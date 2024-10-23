package store

import (
	"context"
	"fmt"
	"log/slog"
	"strings"

	"github.com/darrenmuliawan/setia-monorepo/backend/db"
	"github.com/darrenmuliawan/setia-monorepo/backend/db/dbtype"
)

type Store struct {
	db     DB
	logger *slog.Logger
}

type DB interface {
	db.TxCreator[DB]

	GetStore(ctx context.Context, id dbtype.UUID) (db.StoreStore, error)
	CreateStore(ctx context.Context, params db.CreateStoreParams) error
	GetProducts(ctx context.Context, storeID dbtype.UUID) ([]db.StoreProduct, error)
	GetProduct(ctx context.Context, id dbtype.UUID) (db.StoreProduct, error)
	CreateProduct(ctx context.Context, params db.CreateProductParams) error
	UpdateProduct(ctx context.Context, params db.UpdateProductParams) error
	DeleteProduct(ctx context.Context, id dbtype.UUID) error
}

// Create store
func (s *Store) CreateStore(ctx context.Context, name string, description string, creatorID string) error {
	sl := s.logger.With("name", name, "creator_id", creatorID)

	defer sl.Info("create store")

	// create store in the database.
	err := s.db.CreateStore(ctx, db.CreateStoreParams{
		Name:        name,
		Description: dbtype.New(description).Text(),
		CreatorID:   dbtype.New(creatorID).UUID(),
		Slug:        s.nameToSlug(name),
	})
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to create store: %v", err))
		return err
	}

	return nil
}

func (s *Store) nameToSlug(name string) string {
	return strings.ToLower(strings.ReplaceAll(name, " ", "-"))
}

// Get products
func (s *Store) GetProducts(ctx context.Context, storeID string) ([]db.StoreProduct, error) {
	sl := s.logger.With("store_id", storeID)

	defer sl.Info("get products")

	// get products from the database.
	products, err := s.db.GetProducts(context.Background(), dbtype.New(storeID).UUID())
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
func (s *Store) CreateProduct(ctx context.Context, params db.CreateProductParams) error {
	sl := s.logger.With("store_id", params.StoreID)

	defer sl.Info("create product")

	// create product in the database.
	err := s.db.CreateProduct(ctx, params)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to create product: %v", err))
		return err
	}

	return nil
}

// Update product
func (s *Store) UpdateProduct(ctx context.Context, params db.UpdateProductParams) error {
	sl := s.logger.With("product_id", params.ID)

	defer sl.Info("update product")

	// update product in the database.
	err := s.db.UpdateProduct(ctx, params)
	if err != nil {
		*sl = *sl.With("error", fmt.Sprintf("failed to update product: %v", err))
		return err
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
func (s *Store) IsOwner(ctx context.Context, userID string) (bool, error) {
	store, err := s.db.GetStore(ctx, dbtype.New(userID).UUID())
	if err != nil {
		return false, err
	}

	return store.CreatorID == dbtype.New(userID).UUID(), nil
}

func New(db DB, logger *slog.Logger) *Store {
	return &Store{
		db:     db,
		logger: logger,
	}
}
