package content

import (
	"context"
	"fmt"
	"io"
	"os"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/credentials"
	"github.com/aws/aws-sdk-go-v2/service/s3"
)

type R2Client struct {
	client    *s3.Client
	bucket    string
	publicURL string
}

func NewR2Client(accountID string, accessKey string, secretKey string, bucket string) (*R2Client, error) {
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
