package content

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/credentials"
	"github.com/aws/aws-sdk-go-v2/service/s3"
)

type R2Client struct {
	client    *s3.Client
	bucket    string
	publicURL string
	zoneID    string
	apiToken  string
}

func NewR2Client(accountID string, accessKey string, secretKey string, bucket string, zoneId string, apiToken string) (*R2Client, error) {
	// Create a custom endpoint resolver
	customResolver := aws.EndpointResolverFunc(func(service, region string) (aws.Endpoint, error) {
		return aws.Endpoint{
			URL:           fmt.Sprintf("https://%s.r2.cloudflarestorage.com", accountID),
			SigningRegion: "auto",
		}, nil
	})

	// Configure AWS SDK
	cfg, err := config.LoadDefaultConfig(context.Background(),
		config.WithEndpointResolver(customResolver),
		config.WithCredentialsProvider(credentials.NewStaticCredentialsProvider(accessKey, secretKey, "")),
		config.WithRegion("auto"), // R2 ignores this but it's required
	)
	if err != nil {
		return nil, fmt.Errorf("unable to load SDK config: %w", err)
	}

	// publicURL := fmt.Sprintf("https://%s.r2.cloudflarestorage.com/%s", accountID, bucket)
	return &R2Client{
		client:    s3.NewFromConfig(cfg),
		bucket:    bucket,
		publicURL: "https://cdn.rootnow.online",
		zoneID:    zoneId,
		apiToken:  apiToken,
	}, nil
}

// UploadFile uploads a file to R2
func (c *R2Client) UploadFile(filePath, key string) error {
	file, err := os.Open(filePath)
	if err != nil {
		return fmt.Errorf("unable to open file: %w", err)
	}
	defer file.Close()

	_, err = c.client.PutObject(context.Background(), &s3.PutObjectInput{
		Bucket: aws.String(c.bucket),
		Key:    aws.String(key),
		Body:   file,
	})
	if err != nil {
		return fmt.Errorf("unable to upload file: %w", err)
	}

	return nil
}

// DownloadFile downloads a file from R2
func (c *R2Client) DownloadFile(key, savePath string) error {
	result, err := c.client.GetObject(context.Background(), &s3.GetObjectInput{
		Bucket: aws.String(c.bucket),
		Key:    aws.String(key),
	})
	if err != nil {
		return fmt.Errorf("unable to download file: %w", err)
	}
	defer result.Body.Close()

	file, err := os.Create(savePath)
	if err != nil {
		return fmt.Errorf("unable to create file: %w", err)
	}
	defer file.Close()

	_, err = file.ReadFrom(result.Body)
	return err
}

// ListFiles lists all files in the bucket with the given prefix
func (c *R2Client) ListFiles(prefix string) error {
	result, err := c.client.ListObjectsV2(context.Background(), &s3.ListObjectsV2Input{
		Bucket: aws.String(c.bucket),
		Prefix: aws.String(prefix),
	})
	if err != nil {
		return fmt.Errorf("unable to list files: %w", err)
	}

	for _, object := range result.Contents {
		fmt.Printf("Key: %s, Size: %d bytes\n", *object.Key, object.Size)
	}

	return nil
}

// DeleteFile deletes a file from R2
func (c *R2Client) DeleteFile(key string) error {
	_, err := c.client.DeleteObject(context.Background(), &s3.DeleteObjectInput{
		Bucket: aws.String(c.bucket),
		Key:    aws.String(key),
	})
	if err != nil {
		return fmt.Errorf("unable to delete file: %w", err)
	}

	return nil
}

func (c *R2Client) Upload(ctx context.Context, key string, content any) (string, error) {

	// Purge the cache from Cloudflare
	// err := c.PurgeCache(fmt.Sprintf("%s/%s", c.publicURL, key))
	// if err != nil {
	// 	return "", fmt.Errorf("upload successful but failed to purge cache: %w", err)
	// }

	// Upload the content
	_, err := c.client.PutObject(ctx, &s3.PutObjectInput{
		Bucket: aws.String(c.bucket),
		Key:    aws.String(key),
		Body:   content.(io.Reader),
	})
	if err != nil {
		return "", fmt.Errorf("failed to upload to R2: %w", err)
	}

	// Return the public URL
	return fmt.Sprintf("%s/%s", c.publicURL, key), nil
}

func (c *R2Client) PurgeCache(url string) error {
	purgeURL := fmt.Sprintf("https://api.cloudflare.com/client/v4/zones/%s/purge_cache", c.zoneID)

	body, err := json.Marshal(map[string][]string{
		"files": {url},
	})
	if err != nil {
		return fmt.Errorf("failed to marshal purge body: %w", err)
	}

	log.Println("purge url:", purgeURL)
	log.Println("purge body:", string(body))

	req, err := http.NewRequest(http.MethodPost, purgeURL, bytes.NewBuffer(body))
	if err != nil {
		return fmt.Errorf("failed to create purge request: %w", err)
	}

	req.Header.Set("Authorization", "Bearer "+c.apiToken)
	req.Header.Set("Content-Type", "application/json")

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return fmt.Errorf("failed to send purge request: %w", err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return fmt.Errorf("purge failed with status: %s", resp.Status)
	}

	return nil
}

// GeneratePresignedURL generates a presigned URL for the given object key
func (c *R2Client) GeneratePresignedURL(key string, expiration time.Duration) (string, error) {
	presignClient := s3.NewPresignClient(c.client)

	request, err := presignClient.PresignGetObject(context.Background(), &s3.GetObjectInput{
		Bucket: aws.String(c.bucket),
		Key:    aws.String(key),
	}, s3.WithPresignExpires(expiration))

	if err != nil {
		return "", fmt.Errorf("failed to generate presigned URL: %w", err)
	}

	return request.URL, nil
}

// GeneratePresignedUploadURL generates a presigned URL for uploading
func (c *R2Client) GeneratePresignedUploadURL(key string, expiration time.Duration) (string, error) {
	presignClient := s3.NewPresignClient(c.client)

	request, err := presignClient.PresignPutObject(context.Background(), &s3.PutObjectInput{
		Bucket: aws.String(c.bucket),
		Key:    aws.String(key),
	}, s3.WithPresignExpires(expiration))

	if err != nil {
		return "", fmt.Errorf("failed to generate presigned upload URL: %w", err)
	}

	return request.URL, nil
}
