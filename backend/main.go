package main

import (
	"log"
	"net/http"
)

func main() {
	store := NewStore()

	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/transactions", store.handleGetTransactions)
	mux.HandleFunc("POST /api/transactions", store.handleCreateTransaction)
	mux.HandleFunc("PUT /api/transactions/{id}", store.handleUpdateTransaction)
	mux.HandleFunc("DELETE /api/transactions/{id}", store.handleDeleteTransaction)
	mux.HandleFunc("GET /api/categories", store.handleGetCategories)
	mux.HandleFunc("POST /api/categories", store.handleCreateCategory)
	mux.HandleFunc("PUT /api/categories/{id}", store.handleUpdateCategory)
	mux.HandleFunc("DELETE /api/categories/{id}", store.handleDeleteCategory)

	handler := corsMiddleware(mux)

	log.Println("Server running on port 8081")
	http.ListenAndServe(":8081", handler)
}

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}
