package store

import (
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
	"time"

	"github.com/RootCreatorID/monorepo/backend/api/graph/model"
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

	CreateCalendarAvailability(ctx context.Context, params db.CreateCalendarAvailabilityParams) (db.CalendarAvailability, error)
	UpdateCalendarAvailability(ctx context.Context, params db.UpdateCalendarAvailabilityParams) (db.CalendarAvailability, error)

	CreateFundraisingCampaign(ctx context.Context, params db.CreateFundraisingCampaignParams) (db.FundraisingCampaign, error)
	UpdateFundraisingCampaign(ctx context.Context, params db.UpdateFundraisingCampaignParams) (db.FundraisingCampaign, error)

	CreateLink(ctx context.Context, params db.CreateLinkParams) error
	UpdateLink(ctx context.Context, params db.UpdateLinkParams) error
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
func (s *Store) CreateProduct(ctx context.Context, storeID string, name string, shortDescription *string, description []byte, price *float64, productType string, metadata []byte, imageURL *string, productStatus string, ctaText string, ctaEnabled bool, discount *int) (*db.StoreProduct, error) {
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
		params.Description = description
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
func (s *Store) UpdateProduct(ctx context.Context, userID string, input model.UpdateProductInput) (*db.StoreProduct, error) {
	sl := s.logger.With("product_id", input.ID, "input", input)
	defer sl.Info("update product")

	// check ownership
	isOwner, err := s.IsProductOwner(ctx, input.ID, userID)
	if err != nil {
		return nil, fmt.Errorf("failed to check ownership: %w", err)
	}
	if !isOwner {
		return nil, fmt.Errorf("user is not an owner")
	}

	// fetch product
	product, err := s.db.GetProduct(ctx, dbtype.New(input.ID).UUID())
	if err != nil {
		return nil, fmt.Errorf("failed to fetch product: %w", err)
	}

	// validate product type uniqueness if status is being set to active
	if input.Status != nil && db.ProductStatus(*input.Status) == db.ProductStatusActive && product.Status != db.ProductStatusActive {
		if err := s.ValidateUniqueActiveProductType(ctx, product.StoreID, product.Type.ProductType); err != nil {
			return nil, err
		}
	}

	// marshal metadata
	metadataBytes, err := json.Marshal(input.Metadata)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal metadata: %w", err)
	}

	descriptionBytes, err := json.Marshal(input.Description)
	if err != nil {
		return nil, fmt.Errorf("failed to marshal description: %w", err)
	}

	// build update params
	params := db.UpdateProductParams{
		ID: dbtype.New(input.ID).UUID(),
	}

	if input.Name != nil {
		params.Name = *input.Name
	}
	if input.ShortDescription != nil {
		params.ShortDescription = dbtype.New(*input.ShortDescription).Text()
	}
	if input.Description != nil {
		params.Description = descriptionBytes
	}
	if input.Price != nil {
		params.Price = dbtype.New(*input.Price).Numeric()
	}
	if input.Discount != nil {
		params.Discount = dbtype.New(*input.Discount).Numeric()
	}
	if input.ImageURL != nil {
		params.ImageURL = dbtype.New(*input.ImageURL).Text()
	}
	if input.Status != nil {
		params.Status = db.ProductStatus(*input.Status)

		if params.Status == db.ProductStatusActive {
			params.PublishedAt = dbtype.New(time.Now()).Timestamptz()
		}
	}
	if input.CtaText != nil {
		params.CtaText = dbtype.New(*input.CtaText).Text()
	}
	if input.CtaEnabled != nil {
		params.CtaEnabled = *input.CtaEnabled
	}
	if input.Metadata != nil {
		params.Metadata = metadataBytes
	}

	// update in db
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

// calendar
func (s *Store) CreateAvailability(ctx context.Context, productID string, startDate time.Time, endDate time.Time, availabilityJSON []byte, slotDuration int, timezone string) error {
	logger := s.logger.With("product_id", productID, "start_date", startDate, "end_date", endDate, "availability_json", availabilityJSON, "slot_duration", slotDuration, "timezone", timezone)

	defer logger.Info("create calendar availability")

	// create calendar availability
	_, err := s.db.CreateCalendarAvailability(ctx, db.CreateCalendarAvailabilityParams{
		ProductID:        dbtype.New(productID).UUID(),
		StartDate:        dbtype.New(startDate).Timestamptz(),
		EndDate:          dbtype.New(endDate).Timestamptz(),
		AvailabilityJson: availabilityJSON,
		SlotDuration:     int32(slotDuration),
		Timezone:         dbtype.New(timezone).Text(),
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	return nil
}

func (s *Store) UpdateAvailability(ctx context.Context, productID string, startDate time.Time, endDate time.Time, availabilityJSON []byte, slotDuration int, timezone string) error {
	logger := s.logger.With("product_id", productID, "start_date", startDate, "end_date", endDate, "availability_json", availabilityJSON, "slot_duration", slotDuration, "timezone", timezone)

	defer logger.Info("update calendar availability")

	// update calendar availability
	_, err := s.db.UpdateCalendarAvailability(ctx, db.UpdateCalendarAvailabilityParams{
		ProductID:        dbtype.New(productID).UUID(),
		StartDate:        dbtype.New(startDate).Timestamptz(),
		EndDate:          dbtype.New(endDate).Timestamptz(),
		AvailabilityJson: availabilityJSON,
		SlotDuration:     int32(slotDuration),
		Timezone:         dbtype.New(timezone).Text(),
	})
	if err != nil {
		*logger = *logger.With("error", err)
		return err
	}

	return nil
}

func (s *Store) CreateCalendarProduct(ctx context.Context, userID string, productInput model.CreateProductInput, calendarInput model.CreateCalendarInput) (*model.Product, error) {
	// ownership check
	isOwner, err := s.IsOwner(ctx, productInput.StoreID, userID)
	if err != nil {
		return nil, fmt.Errorf("ownership check failed: %w", err)
	}
	if !isOwner {
		return nil, fmt.Errorf("user is not the owner of the store")
	}

	var result *model.Product

	// Use Update to begin transaction
	err = s.db.Update(ctx, func(tx DB) error {
		// Create transaction-aware store and calendar services
		txStore := New(tx, s.logger)

		// marshal metadata
		metadataBytes, err := json.Marshal(productInput.Metadata)
		if err != nil {
			return fmt.Errorf("failed to marshal metadata: %w", err)
		}

		// marshal description
		descriptionBytes, err := json.Marshal(productInput.Description)
		if err != nil {
			return fmt.Errorf("failed to marshal metadata: %w", err)
		}

		ctaText := ""
		if productInput.CtaText != nil {
			ctaText = *productInput.CtaText
		}

		ctaEnabled := false
		if productInput.CtaEnabled != nil {
			ctaEnabled = *productInput.CtaEnabled
		}

		// 1. Create product (this uses the transaction)
		p, err := txStore.CreateProduct(
			ctx,
			productInput.StoreID,
			productInput.Name,
			productInput.ShortDescription,
			descriptionBytes,
			productInput.Price,
			string(productInput.Type),
			metadataBytes,
			nil,
			string(productInput.Status),
			ctaText,
			ctaEnabled,
			productInput.Discount,
		)
		if err != nil {
			return fmt.Errorf("failed to create product: %w", err)
		}

		// 2. Parse calendar fields
		startDate, err := time.Parse(time.RFC3339, calendarInput.StartDate)
		if err != nil {
			return fmt.Errorf("invalid startDate: %w", err)
		}
		endDate, err := time.Parse(time.RFC3339, calendarInput.EndDate)
		if err != nil {
			return fmt.Errorf("invalid endDate: %w", err)
		}
		availabilityBytes, err := json.Marshal(calendarInput.AvailabilityJSON)
		if err != nil {
			return fmt.Errorf("failed to marshal availability JSON: %w", err)
		}

		// 3. Create calendar availability (this also uses the same transaction)
		err = txStore.CreateAvailability(
			ctx,
			s.UUIDToString(p.ID),
			startDate,
			endDate,
			availabilityBytes,
			calendarInput.SlotDuration,
			calendarInput.Timezone,
		)
		if err != nil {
			return fmt.Errorf("failed to create calendar availability: %w", err)
		}

		// 4. Prepare result
		result = &model.Product{
			ID:       s.UUIDToString(p.ID),
			Name:     p.Name,
			Type:     model.ProductType(p.Type.ProductType),
			Metadata: productInput.Metadata,
			Status:   model.ProductStatus(p.Status),
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return result, nil
}

func (s *Store) UpdateCalendarProduct(ctx context.Context, userID string, productInput model.UpdateProductInput, calendarInput model.UpdateCalendarInput) (*model.Product, error) {
	sl := s.logger.With("product_id", productInput.ID)
	defer sl.Info("update calendar product")

	// ownership check
	isOwner, err := s.IsProductOwner(ctx, productInput.ID, userID)
	if err != nil {
		return nil, fmt.Errorf("ownership check failed: %w", err)
	}
	if !isOwner {
		return nil, fmt.Errorf("user is not the owner of the product")
	}

	var result *model.Product

	// Use transaction
	err = s.db.Update(ctx, func(tx DB) error {
		txStore := New(tx, s.logger)

		// 1. Update product
		updatedProduct, err := txStore.UpdateProduct(ctx, userID, productInput)
		if err != nil {
			return fmt.Errorf("failed to update product: %w", err)
		}

		// 2. Parse calendar input
		startDate, err := time.Parse(time.RFC3339, calendarInput.StartDate)
		if err != nil {
			return fmt.Errorf("invalid startDate: %w", err)
		}
		endDate, err := time.Parse(time.RFC3339, calendarInput.EndDate)
		if err != nil {
			return fmt.Errorf("invalid endDate: %w", err)
		}
		availabilityBytes, err := json.Marshal(calendarInput.AvailabilityJSON)
		if err != nil {
			return fmt.Errorf("failed to marshal availability JSON: %w", err)
		}

		// 3. Update availability
		err = txStore.UpdateAvailability(
			ctx,
			s.UUIDToString(updatedProduct.ID),
			startDate,
			endDate,
			availabilityBytes,
			calendarInput.SlotDuration,
			calendarInput.Timezone,
		)
		if err != nil {
			return fmt.Errorf("failed to update availability: %w", err)
		}

		// 4. Return result
		result = &model.Product{
			ID:       s.UUIDToString(updatedProduct.ID),
			Name:     updatedProduct.Name,
			Type:     model.ProductType(updatedProduct.Type.ProductType),
			Metadata: productInput.Metadata,
			Status:   model.ProductStatus(updatedProduct.Status),
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return result, nil
}

//fundraising

func (s *Store) CreateFundraisingCampaign(ctx context.Context, input model.CreateFundraisingCampaignInput, userID string, productID string) (*db.FundraisingCampaign, error) {
	logger := s.logger.With("input", input)

	// Parse deadline
	var parsedDeadline *time.Time
	if input.Deadline != nil {
		date, err := time.Parse(time.RFC3339, *input.Deadline)
		if err != nil {
			return nil, fmt.Errorf("invalid deadline format: %w", err)
		}
		parsedDeadline = &date
	}

	var imageURL string
	if input.ImageURL != nil {
		imageURL = *input.ImageURL
	}

	// Prepare DB params
	params := db.CreateFundraisingCampaignParams{
		Title:     input.Title,
		ProductID: dbtype.New(productID).UUID(),
		CreatorID: userID,
		Amount:    int64(input.GoalAmount),
		ImageURL:  dbtype.New(imageURL).Text(),
		Status:    db.FundraisingStatus(input.Status),
	}

	if parsedDeadline != nil {
		params.Deadline = dbtype.New(*parsedDeadline).Timestamptz()
	}

	campaign, err := s.db.CreateFundraisingCampaign(ctx, params)
	if err != nil {
		logger.Error("failed to create fundraising campaign", "error", err)
		return nil, err
	}

	return &campaign, nil
}

func (s *Store) UpdateFundraisingCampaign(ctx context.Context, input model.UpdateFundraisingCampaignInput, userID string) (*db.FundraisingCampaign, error) {
	logger := s.logger.With("input", input)

	defer logger.Info("update fundraising campaign")

	params := db.UpdateFundraisingCampaignParams{
		ID:        dbtype.New(input.ID).UUID(),
		CreatorID: userID,
	}

	if input.Title != nil {
		params.Title = *input.Title
	}

	if input.GoalAmount != nil {
		params.Amount = int64(*input.GoalAmount)
	}
	if input.ImageURL != nil {
		params.ImageURL = dbtype.New(*input.ImageURL).Text()
	}
	if input.Status != nil {
		params.Status = db.FundraisingStatus(*input.Status)
	}
	if input.Deadline != nil {
		d, err := time.Parse(time.RFC3339, *input.Deadline)
		if err != nil {
			return nil, fmt.Errorf("invalid deadline format: %w", err)
		}
		params.Deadline = dbtype.New(d).Timestamptz()
	}

	// Perform DB update
	campaign, err := s.db.UpdateFundraisingCampaign(ctx, params)
	if err != nil {
		logger.Error("failed to update fundraising campaign", "error", err)
		return nil, err
	}

	return &campaign, nil
}

func (s *Store) CreateFundraisingProduct(ctx context.Context, userID string, productInput model.CreateProductInput, fundraisingInput model.CreateFundraisingCampaignInput) (*model.Product, error) {
	// ownership check
	isOwner, err := s.IsOwner(ctx, productInput.StoreID, userID)
	if err != nil {
		return nil, fmt.Errorf("ownership check failed: %w", err)
	}
	if !isOwner {
		return nil, fmt.Errorf("user is not the owner of the store")
	}

	var result *model.Product

	err = s.db.Update(ctx, func(tx DB) error {
		txStore := New(tx, s.logger)

		// marshal metadata
		metadataBytes, err := json.Marshal(productInput.Metadata)
		if err != nil {
			return fmt.Errorf("failed to marshal metadata: %w", err)
		}

		// marshal description
		descriptionBytes, err := json.Marshal(productInput.Description)
		if err != nil {
			return fmt.Errorf("failed to marshal metadata: %w", err)
		}

		ctaText := ""
		if productInput.CtaText != nil {
			ctaText = *productInput.CtaText
		}

		ctaEnabled := false
		if productInput.CtaEnabled != nil {
			ctaEnabled = *productInput.CtaEnabled
		}

		// 1. Create product
		p, err := txStore.CreateProduct(
			ctx,
			productInput.StoreID,
			productInput.Name,
			productInput.ShortDescription,
			descriptionBytes,
			productInput.Price,
			string(productInput.Type),
			metadataBytes,
			nil,
			string(productInput.Status),
			ctaText,
			ctaEnabled,
			productInput.Discount,
		)
		if err != nil {
			return fmt.Errorf("failed to create product: %w", err)
		}

		// 2. Create fundraising campaign
		_, err = txStore.CreateFundraisingCampaign(ctx, fundraisingInput, userID, s.UUIDToString(p.ID))
		if err != nil {
			return fmt.Errorf("failed to create fundraising campaign: %w", err)
		}

		// 3. Prepare result
		result = &model.Product{
			ID:       s.UUIDToString(p.ID),
			Name:     p.Name,
			Type:     model.ProductType(p.Type.ProductType),
			Metadata: productInput.Metadata,
			Status:   model.ProductStatus(p.Status),
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return result, nil
}

func (s *Store) UpdateFundraisingProduct(ctx context.Context, userID string, productInput model.UpdateProductInput, fundraisingInput model.UpdateFundraisingCampaignInput) (*model.Product, error) {
	var result *model.Product

	err := s.db.Update(ctx, func(tx DB) error {
		txStore := New(tx, s.logger)

		// 1. Update Product
		p, err := txStore.UpdateProduct(ctx, userID, productInput)
		if err != nil {
			return fmt.Errorf("failed to update product: %w", err)
		}

		// 2. Update Fundraising Campaign
		_, err = txStore.UpdateFundraisingCampaign(ctx, fundraisingInput, userID)
		if err != nil {
			return fmt.Errorf("failed to update fundraising campaign: %w", err)
		}

		// 3. Build result
		result = &model.Product{
			ID:       s.UUIDToString(p.ID),
			Name:     p.Name,
			Type:     model.ProductType(p.Type.ProductType),
			Metadata: productInput.Metadata,
			Status:   model.ProductStatus(p.Status),
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return result, nil
}

//link

func (s *Store) CreateLink(ctx context.Context, productID string, link string) error {
	sl := s.logger.With("productID", productID, "link", link)

	defer sl.Info("create link")

	return s.db.CreateLink(ctx, db.CreateLinkParams{
		ProductID: dbtype.New(productID).UUID(),
		Url:       link,
	})
}

func (s *Store) UpdateLink(ctx context.Context, productID string, link string) error {
	sl := s.logger.With("productID", productID, "link", link)

	defer sl.Info("update link")

	return s.db.UpdateLink(ctx, db.UpdateLinkParams{
		ProductID: dbtype.New(productID).UUID(),
		Url:       link,
	})
}

func (s *Store) CreateLinkProduct(ctx context.Context, userID string, productInput model.CreateProductInput, linkInput model.CreateLinkInput) (*model.Product, error) {
	// ownership check
	isOwner, err := s.IsOwner(ctx, productInput.StoreID, userID)
	if err != nil {
		return nil, fmt.Errorf("ownership check failed: %w", err)
	}
	if !isOwner {
		return nil, fmt.Errorf("user is not the owner of the store")
	}

	var result *model.Product

	// Use Update to begin transaction
	err = s.db.Update(ctx, func(tx DB) error {
		// Create transaction-aware store and calendar services
		txStore := New(tx, s.logger)

		// marshal metadata
		metadataBytes, err := json.Marshal(productInput.Metadata)
		if err != nil {
			return fmt.Errorf("failed to marshal metadata: %w", err)
		}

		// marshal description
		descriptionBytes, err := json.Marshal(productInput.Description)
		if err != nil {
			return fmt.Errorf("failed to marshal metadata: %w", err)
		}

		ctaText := ""
		if productInput.CtaText != nil {
			ctaText = *productInput.CtaText
		}

		ctaEnabled := false
		if productInput.CtaEnabled != nil {
			ctaEnabled = *productInput.CtaEnabled
		}

		// 1. Create product (this uses the transaction)
		p, err := txStore.CreateProduct(
			ctx,
			productInput.StoreID,
			productInput.Name,
			productInput.ShortDescription,
			descriptionBytes,
			productInput.Price,
			string(productInput.Type),
			metadataBytes,
			nil,
			string(productInput.Status),
			ctaText,
			ctaEnabled,
			productInput.Discount,
		)
		if err != nil {
			return fmt.Errorf("failed to create product: %w", err)
		}

		// 3. Create link (this also uses the same transaction)
		err = txStore.CreateLink(
			ctx,
			s.UUIDToString(p.ID),
			linkInput.Link,
		)
		if err != nil {
			return fmt.Errorf("failed to create link: %w", err)
		}

		// 4. Prepare result
		result = &model.Product{
			ID:       s.UUIDToString(p.ID),
			Name:     p.Name,
			Type:     model.ProductType(p.Type.ProductType),
			Metadata: productInput.Metadata,
			Status:   model.ProductStatus(p.Status),
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return result, nil
}

func (s *Store) UpdateLinkProduct(ctx context.Context, userID string, productInput model.UpdateProductInput, linkInput model.UpdateLinkInput) (*model.Product, error) {
	sl := s.logger.With("product_id", productInput.ID)
	defer sl.Info("update link product")

	// ownership check
	isOwner, err := s.IsProductOwner(ctx, productInput.ID, userID)
	if err != nil {
		return nil, fmt.Errorf("ownership check failed: %w", err)
	}
	if !isOwner {
		return nil, fmt.Errorf("user is not the owner of the product")
	}

	var result *model.Product

	// Use transaction
	err = s.db.Update(ctx, func(tx DB) error {
		txStore := New(tx, s.logger)

		// 1. Update product
		updatedProduct, err := txStore.UpdateProduct(ctx, userID, productInput)
		if err != nil {
			return fmt.Errorf("failed to update product: %w", err)
		}

		// 3. Update link
		err = txStore.UpdateLink(
			ctx,
			s.UUIDToString(updatedProduct.ID),
			linkInput.Link,
		)
		if err != nil {
			return fmt.Errorf("failed to update link: %w", err)
		}

		// 4. Return result
		result = &model.Product{
			ID:       s.UUIDToString(updatedProduct.ID),
			Name:     updatedProduct.Name,
			Type:     model.ProductType(updatedProduct.Type.ProductType),
			Metadata: productInput.Metadata,
			Status:   model.ProductStatus(updatedProduct.Status),
		}

		return nil
	})

	if err != nil {
		return nil, err
	}

	return result, nil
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
