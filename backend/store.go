package main

import (
	"fmt"
	"sync"
)

type Store struct {
	mu           sync.RWMutex
	transactions []Transaction
	categories   []Category
	nextTxID     int
	nextCatID    int
}

func NewStore() *Store {
	return &Store{
		transactions: []Transaction{},
		categories:   defaultCategories(),
		nextTxID:     1,
		nextCatID:    1,
	}
}

func defaultCategories() []Category {
	return []Category{
		{ID: "cat-1", Name: "Food", Color: "#ff8a00"},
		{ID: "cat-2", Name: "Transport", Color: "#ff54bb"},
		{ID: "cat-3", Name: "Shopping", Color: "#a1cbfd"},
		{ID: "cat-4", Name: "Bills", Color: "#ff8465"},
		{ID: "cat-5", Name: "Entertainment", Color: "#94ffe8"},
	}
}

func (s *Store) AddTransaction(t Transaction) Transaction {
	s.mu.Lock()
	defer s.mu.Unlock()
	t.ID = fmt.Sprintf("tx-%d", s.nextTxID)
	s.nextTxID++
	s.transactions = append(s.transactions, t)
	return t
}

func (s *Store) GetTransactions() []Transaction {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]Transaction, len(s.transactions))
	copy(result, s.transactions)
	return result
}

func (s *Store) AddCategory(c Category) Category {
	s.mu.Lock()
	defer s.mu.Unlock()
	c.ID = fmt.Sprintf("cat-%d", s.nextCatID)
	s.nextCatID++
	s.categories = append(s.categories, c)
	return c
}

func (s *Store) GetCategories() []Category {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]Category, len(s.categories))
	copy(result, s.categories)
	return result
}

func (s *Store) UpdateTransaction(id string, t Transaction) (Transaction, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i, tx := range s.transactions {
		if tx.ID == id {
			t.ID = id
			s.transactions[i] = t
			return t, true
		}
	}
	return Transaction{}, false
}

func (s *Store) DeleteTransaction(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i, tx := range s.transactions {
		if tx.ID == id {
			s.transactions = append(s.transactions[:i], s.transactions[i+1:]...)
			return true
		}
	}
	return false
}

func (s *Store) UpdateCategory(id string, c Category) (Category, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i, cat := range s.categories {
		if cat.ID == id {
			c.ID = id
			s.categories[i] = c
			return c, true
		}
	}
	return Category{}, false
}

func (s *Store) DeleteCategory(id string) bool {
	s.mu.Lock()
	defer s.mu.Unlock()
	for i, cat := range s.categories {
		if cat.ID == id {
			s.categories = append(s.categories[:i], s.categories[i+1:]...)
			return true
		}
	}
	return false
}
