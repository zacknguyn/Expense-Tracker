package main

type TransactionType string

const (
	TypeExpense TransactionType = "expense"
	TypeIncome  TransactionType = "income"
)

type Transaction struct {
	ID            string          `json:"id"`
	Title         string          `json:"title"`
	Amount        float64         `json:"amount"`
	Category      string          `json:"category"`
	Date          string          `json:"date"`
	Note          string          `json:"note,omitempty"`
	PaymentMethod string          `json:"paymentMethod"`
	Type          TransactionType `json:"type"`
}

type Category struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	Color string `json:"color"`
}
