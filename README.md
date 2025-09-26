# Pythonic-Shit - Educational Python Applications

This directory contains educational Python applications demonstrating various programming concepts.

## Projects

### 1. Banking System (`app.py`, `main.py`)
A Flask web application and CLI tool demonstrating a simple banking system with:
- PIN-based authentication
- Balance inquiry, withdrawal, and deposit operations
- Session management (web version)
- In-memory data storage

### 2. Credit Card Number Generator (`credit_card_generator.py`)
An educational command-line tool that generates random 16-digit numbers for learning purposes.

**⚠️ IMPORTANT DISCLAIMER**: This tool generates purely random numbers for educational and testing purposes only. These numbers should NEVER be used for real transactions or any fraudulent activities.

## Installation

### Prerequisites
- Python 3.8+ (tested with Python 3.9.6)
- Flask (for the banking web app)

### Setup
```bash
cd Pythonic-Shit

# Create virtual environment (recommended)
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install Flask for the banking app
pip install flask
```

## Usage

### Banking System

#### CLI Version
```bash
python3 main.py
```

#### Web Version
```bash
python3 app.py
# Visit http://localhost:5000 in your browser
```

**Test Credentials:**
- PIN: 123, 456, or 789
- Default balances: 50000, 2000, 500

### Credit Card Number Generator

#### Basic Usage
```bash
# Generate one random 16-digit number
python3 credit_card_generator.py

# Generate multiple numbers
python3 credit_card_generator.py -n 5

# Generate with custom separator
python3 credit_card_generator.py -n 3 -s " "

# Show help
python3 credit_card_generator.py --help
```

#### Options
- `-n, --num`: Number of credit card numbers to generate (default: 1)
- `-s, --separator`: Separator between generated numbers (default: newline)
- `-h, --help`: Show help message

#### Examples
```bash
# Single number
$ python3 credit_card_generator.py
8290826782208130

# Multiple numbers (newline separated)
$ python3 credit_card_generator.py -n 3
8371852761817027
5292978033895314
2190691713597947

# Space-separated numbers
$ python3 credit_card_generator.py -n 3 -s " "
7167865031260557 6006819395554563 7485051765487991
```

## Development

### Testing (Optional)
To set up testing:
```bash
pip install pytest pytest-flask

# Create test files and run
pytest
```

### Code Style (Optional)
```bash
pip install black isort flake8

# Format code
black .
isort .

# Lint code
flake8 .
```

## Project Structure
```
Pythonic-Shit/
├── app.py                      # Flask web banking application
├── main.py                     # CLI banking application
├── credit_card_generator.py    # Credit card number generator tool
├── Templates/                  # HTML templates for Flask app
│   ├── index.html             # Login page
│   ├── dashboard.html         # Account dashboard
│   ├── withdraw.html          # Withdrawal form
│   └── deposit.html           # Deposit form
├── .venv/                     # Virtual environment (created after setup)
└── README.md                  # This file
```

## Educational Goals

These applications demonstrate:
- **Banking System**: Web development with Flask, session management, form handling, basic security concepts
- **Credit Card Generator**: Command-line argument parsing, random number generation, string formatting, error handling
- **General Python**: File organization, documentation, virtual environments, testing strategies

## Security Notes

- The banking system uses in-memory storage and is not suitable for production
- Always use proper databases and authentication in real applications
- The credit card generator creates random numbers - never use for actual financial purposes
- Follow secure coding practices when developing financial applications

## License

Educational use only. Not for commercial or production use.
