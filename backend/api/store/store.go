package store

import (
	"context"
	"fmt"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/db"
	"github.com/RootCreatorID/monorepo/backend/db/dbtype"
)

type Store struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetStore(ctx context.Context, slug string) (db.StoreStore, error)
	GetStoreByID(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	UpdateStore(ctx context.Context, params db.UpdateStoreParams) error
	CreateStore(ctx context.Context, params db.CreateStoreParams) (db.StoreStore, error)
	GetProducts(ctx context.Context, storeID dbtype.UUID) ([]db.StoreProduct, error)
	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	CreateProduct(ctx context.Context, params db.CreateProductParams) (db.StoreProduct, error)
	UpdateProduct(ctx context.Context, params db.UpdateProductParams) (db.StoreProduct, error)
	UpdateProductStatus(ctx context.Context, params db.UpdateProductStatusParams) error
	DeleteProduct(ctx context.Context, id dbtype.UUID) error
	GetStoreByCreatorID(ctx context.Context, creatorID string) (db.StoreStore, error)
	UpdateTheme(ctx context.Context, params db.UpdateThemeParams) error
	AddStoreCategory(ctx context.Context, params db.AddStoreCategoryParams) error
	CleanStoreCategories(ctx context.Context, storeID dbtype.UUID) error
	GetCategories(ctx context.Context) ([]db.StoreCategory, error)
	GetStoreCategories(ctx context.Context, storeID dbtype.UUID) ([]db.StoreStoreCategory, error)
	GetStoreProductTypeExistence(ctx context.Context, storeID dbtype.UUID) (db.GetStoreProductTypeExistenceRow, error)
}

// Get store
func (s *Store) GetStore(ctx context.Context, slug string) (*db.StoreStore, error) {
	sl := s.logger.With("slug", slug)

	defer sl.Info("get store")

	// get store from the database.
	store, err := s.db.GetStore(ctx, slug)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to get store: %v", err))
		return nil, err
	}
	return &store, nil
}

// Get store by ID
func (s *Store) GetStoreByID(ctx context.Context, id string) (*db.StoreStore, error) {
	sl := s.logger.With("store_id", id)

	defer sl.Info("get store by ID")

	// get store from the database.
	store, err := s.db.GetStoreByID(ctx, dbtype.New(id).UUID())
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to get store: %v", err))
		return nil, err
	}
	return &store, nil
}

// Get store by creator ID
func (s *Store) GetStoreByCreatorID(ctx context.Context, creatorID string) (*db.StoreStore, error) {
	sl := s.logger.With("creator_id", creatorID)

	defer sl.Info("get store by creator ID")

	// get store from the database.
	store, err := s.db.GetStoreByCreatorID(ctx, creatorID)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to get store: %v", err))
		return nil, err
	}
	return &store, nil
}

// Update theme
func (s *Store) UpdateTheme(ctx context.Context, storeID string, themeID int) error {
	sl := s.logger.With("store_id", storeID, "theme_id", themeID)

	defer sl.Info("update theme")

	// update theme
	err := s.db.UpdateTheme(ctx, db.UpdateThemeParams{
		ID:      dbtype.New(storeID).UUID(),
		ThemeID: int32(themeID),
	})
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to update theme: %v", err))
		return err
	}
	return nil
}

// Update store
func (s *Store) UpdateStore(ctx context.Context, storeID string, slug string, name string, description *string, isActive bool, thankyouMessage *string, tagline *string) error {
	sl := s.logger.With("slug", slug, "name", name, "description", description, "isActive", isActive, "thankyouMessage", thankyouMessage, "tagline", tagline)

	defer sl.Info("update store")

	// update store in the database.
	params := db.UpdateStoreParams{
		ID:       dbtype.New(storeID).UUID(),
		Slug:     slug,
		Name:     name,
		IsActive: isActive,
	}
	if description != nil {
		params.Description = dbtype.New(*description).Text()
	}

	if thankyouMessage != nil {
		params.ThankyouMessage = dbtype.New(*thankyouMessage).Text()
	}

	if tagline != nil {
		params.Tagline = dbtype.New(*tagline).Text()
	}

	err := s.db.UpdateStore(ctx, params)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to update store: %v", err))
		return err
	}

	return nil
}

// Create store
func (s *Store) CreateStore(ctx context.Context, name string, description string, creatorID string, slug string, categories []string) error {
	sl := s.logger.With("name", name, "creator_id", creatorID, "slug", slug)

	defer sl.Info("create store")

	// create store in the database.
	store, err := s.db.CreateStore(ctx, db.CreateStoreParams{
		Name:        name,
		Description: dbtype.New(description).Text(),
		CreatorID:   creatorID,
		Slug:        slug,
	})
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to create store: %v", err))
		return err
	}

	// add categories
	for _, category := range categories {
		err := s.db.AddStoreCategory(ctx, db.AddStoreCategoryParams{
			StoreID:  store.ID,
			Category: category,
		})

		if err != nil {
			*sl = *sl.With("error", fmt.Sprintf("failed to add category: %v", err))
			return err
		}
	}

	return nil
}

// Get products
func (s *Store) GetProducts(ctx context.Context, slug string) ([]db.StoreProduct, error) {
	sl := s.logger.With("slug", slug)

	defer sl.Info("get products")

	// get store by slug
	store, err := s.db.GetStore(ctx, slug)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to get store: %v", err))
		return nil, err
	}

	// get products from the database.
	products, err := s.db.GetProducts(context.Background(), store.ID)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to get products: %v", err))
		return nil, err
	}

	return products, nil
}

// Get product details
func (s *Store) GetProduct(ctx context.Context, id string) (*db.StoreProduct, error) {
	sl := s.logger.With("product_id", id)

	defer sl.Info("get product")

	// get product details from the database.
	product, err := s.db.GetProduct(ctx, dbtype.New(id).UUID())
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to get product: %v", err))
		return nil, err
	}

	return &product, nil
}

// Add product
func (s *Store) CreateProduct(ctx context.Context, storeID string, name string, shortDescription *string, description *string, price *float64, productType string, metadata []byte, imageURL *string, productStatus string, ctaText string, ctaEnabled bool, discount *int) (*db.StoreProduct, error) {
	sl := s.logger.With("store_id", storeID)

	defer sl.Info("create product")

	// check if product type is unique
	if db.ProductStatus(productStatus) == db.ProductStatusActive {
		err := s.ValidateUniqueActiveProductType(ctx, dbtype.New(storeID).UUID(), db.ProductType(productType))
		if err != nil {
			return nil, err
		}
	}

	// create product in the database.
	params := db.CreateProductParams{
		StoreID: dbtype.New(storeID).UUID(),
		Name:    name,
		Type: db.NullProductType{
			ProductType: db.ProductType(productType),
			Valid:       true,
		},
		Status:     db.ProductStatus(productStatus),
		CtaText:    dbtype.New(ctaText).Text(),
		CtaEnabled: ctaEnabled,
	}

	if shortDescription != nil {
		params.ShortDescription = dbtype.New(*shortDescription).Text()
	}

	if description != nil {
		params.Description = dbtype.New(*description).Text()
	}
	if price != nil {
		params.Price = dbtype.New(*price).Numeric()
	}
	if discount != nil {
		params.Discount = dbtype.New(*discount).Numeric()
	}

	if metadata != nil {
		params.Metadata = metadata
	}
	if imageURL != nil {
		params.ImageURL = dbtype.New(*imageURL).Text()
	}
	if db.ProductStatus(productStatus) == db.ProductStatusActive {
		params.PublishedAt = dbtype.New(time.Now()).Timestamptz()
	}

	product, err := s.db.CreateProduct(ctx, params)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to create product: %v", err))
		return nil, err
	}

	return &product, nil
}

// Update product
func (s *Store) UpdateProduct(ctx context.Context, id string, name string, shortDescription string, description string, price float64, metadata []byte, imageURL string, status string, ctaText string, ctaEnabled bool, discount int) (*db.StoreProduct, error) {
	sl := s.logger.With("product_id", id)
	defer sl.Info("update product")

	product, err := s.db.GetProduct(ctx, dbtype.New(id).UUID())
	if err != nil {
		return nil, fmt.Errorf("failed to fetch product: %w", err)
	}

	if db.ProductStatus(status) == db.ProductStatusActive && product.Status != db.ProductStatusActive {
		if err := s.ValidateUniqueActiveProductType(ctx, product.StoreID, product.Type.ProductType); err != nil {
			return nil, err
		}
	}

	params := db.UpdateProductParams{
		ID:               dbtype.New(id).UUID(),
		Name:             name,
		ShortDescription: dbtype.New(shortDescription).Text(),
		Description:      dbtype.New(description).Text(),
		Price:            dbtype.New(price).Numeric(),
		Discount:         dbtype.New(discount).Numeric(),
		Metadata:         metadata,
		ImageURL:         dbtype.New(imageURL).Text(),
		Status:           db.ProductStatus(status),
		CtaText:          dbtype.New(ctaText).Text(),
		CtaEnabled:       ctaEnabled,
	}

	// Set published_at when status changes to active
	if db.ProductStatus(status) == db.ProductStatusActive {
		params.PublishedAt = dbtype.New(time.Now()).Timestamptz()
	}

	updatedProduct, err := s.db.UpdateProduct(ctx, params)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to update product: %v", err))
		return nil, err
	}

	return &updatedProduct, nil
}

// Update product status
func (s *Store) UpdateProductStatus(ctx context.Context, id string, status string) error {
	sl := s.logger.With("product_id", id)
	defer sl.Info("update product status")

	product, err := s.db.GetProduct(ctx, dbtype.New(id).UUID())
	if err != nil {
		return fmt.Errorf("failed to fetch product: %w", err)
	}

	if db.ProductStatus(status) == db.ProductStatusActive && product.Status != db.ProductStatusActive {
		if err := s.ValidateUniqueActiveProductType(ctx, product.StoreID, product.Type.ProductType); err != nil {
			return err
		}
	}

	params := db.UpdateProductStatusParams{
		ID:     dbtype.New(id).UUID(),
		Status: db.ProductStatus(status),
	}

	// Set published_at when status changes to active
	if db.ProductStatus(status) == db.ProductStatusActive {
		params.PublishedAt = dbtype.New(time.Now()).Timestamptz()
	}

	if err := s.db.UpdateProductStatus(ctx, params); err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to update product: %v", err))
		return err
	}

	return nil
}

// validate product type and status
func (s *Store) ValidateUniqueActiveProductType(ctx context.Context, storeID dbtype.UUID, productType db.ProductType) error {
	exist, err := s.db.GetStoreProductTypeExistence(ctx, storeID)
	if err != nil {
		return fmt.Errorf("failed to check existing product types: %w", err)
	}

	switch productType {
	case db.ProductTypeQa:
		if exist.IsQnaExist {
			return fmt.Errorf("an active QnA product already exists")
		}
	case db.ProductTypeCalendar:
		if exist.IsCalendarExist {
			return fmt.Errorf("an active Calendar product already exists")
		}
	case db.ProductTypeTips:
		if exist.IsTipsExist {
			return fmt.Errorf("an active Tips product already exists")
		}
	}

	return nil
}

// Delete product
func (s *Store) DeleteProduct(ctx context.Context, id string) error {
	sl := s.logger.With("product_id", id)

	defer sl.Info("delete product")

	// delete product in the database.
	err := s.db.DeleteProduct(ctx, dbtype.New(id).UUID())
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to delete product: %v", err))
		return err
	}

	return nil
}

// Is owner
func (s *Store) IsOwner(ctx context.Context, storeID string, userID string) (bool, error) {
	store, err := s.db.GetStoreByID(ctx, dbtype.New(storeID).UUID())
	if err != nil {
		return false, err
	}

	return store.CreatorID == userID, nil
}

// Is product owner
func (s *Store) IsProductOwner(ctx context.Context, productID string, userID string) (bool, error) {
	product, err := s.GetProduct(ctx, productID)
	if err != nil {
		return false, err
	}

	// get store
	return s.IsOwner(ctx, s.UUIDToString(product.StoreID), userID)
}

// Get creator store
func (s *Store) GetCreatorStore(ctx context.Context, creatorID string) (*db.StoreStore, error) {
	store, err := s.db.GetStoreByCreatorID(ctx, creatorID)
	if err != nil {
		return nil, err
	}

	return &store, nil
}

// Get categories
func (s *Store) GetCategories(ctx context.Context) ([]db.StoreCategory, error) {
	categories, err := s.db.GetCategories(ctx)
	if err != nil {
		return nil, err
	}

	return categories, nil
}

// Get store categories
func (s *Store) GetStoreCategories(ctx context.Context, storeID string) ([]db.StoreStoreCategory, error) {
	categories, err := s.db.GetStoreCategories(ctx, dbtype.New(storeID).UUID())
	if err != nil {
		return nil, err
	}

	return categories, nil
}

// add categories
func (s *Store) AddStoreCategory(ctx context.Context, storeID string, category string) error {
	return s.db.AddStoreCategory(ctx, db.AddStoreCategoryParams{
		StoreID:  dbtype.New(storeID).UUID(),
		Category: category,
	})
}

// clean categories
func (s *Store) CleanStoreCategories(ctx context.Context, storeID string) error {
	return s.db.CleanStoreCategories(ctx, dbtype.New(storeID).UUID())
}

func (s *Store) UUIDToString(uuid dbtype.UUID) string {
	return fmt.Sprintf("%x-%x-%x-%x-%x", uuid.Bytes[0:4], uuid.Bytes[4:6], uuid.Bytes[6:8], uuid.Bytes[8:10], uuid.Bytes[10:16])
}

func New(db DB, logger *slog.Logger) *Store {
	return &Store{
		db:     db,
		logger: logger,
	}
}
