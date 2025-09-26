#!/usr/bin/env python3
"""
Credit Card Generator - Flask Web Application

A web interface for the educational credit card number generator.
This provides a user-friendly GUI for generating random 16-digit numbers.

⚠️ EDUCATIONAL PURPOSE ONLY - Do not use for real transactions!
"""

from flask import Flask, render_template, request, jsonify
from credit_card_generator import generate_card_number
import json

app = Flask(__name__)

@app.route('/')
def index():
    """Main page with the credit card generator interface."""
    return render_template('index.html')

@app.route('/generate', methods=['POST'])
def generate():
    """API endpoint to generate credit card numbers."""
    try:
        # Get parameters from the request
        data = request.get_json()
        num_cards = int(data.get('num_cards', 1))
        separator = data.get('separator', '\n')
        format_option = data.get('format_option', 'plain')
        
        # Validate input
        if num_cards <= 0:
            return jsonify({
                'success': False,
                'error': 'Number of cards must be a positive integer'
            }), 400
        
        if num_cards > 100:  # Reasonable limit for web interface
            return jsonify({
                'success': False,
                'error': 'Too many cards requested (max: 100 for web interface)'
            }), 400
        
        # Generate the credit card numbers
        card_numbers = []
        for _ in range(num_cards):
            card_number = generate_card_number()
            
            # Apply formatting based on user preference
            if format_option == 'spaced':
                # Add spaces every 4 digits (XXXX XXXX XXXX XXXX)
                formatted_card = ' '.join([card_number[i:i+4] for i in range(0, 16, 4)])
            elif format_option == 'dashed':
                # Add dashes every 4 digits (XXXX-XXXX-XXXX-XXXX)
                formatted_card = '-'.join([card_number[i:i+4] for i in range(0, 16, 4)])
            else:
                # Plain format (XXXXXXXXXXXXXXXX)
                formatted_card = card_number
            
            card_numbers.append(formatted_card)
        
        # Join with separator
        if separator == 'newline':
            separator = '\n'
        elif separator == 'space':
            separator = ' '
        elif separator == 'comma':
            separator = ', '
        
        result = separator.join(card_numbers)
        
        return jsonify({
            'success': True,
            'cards': card_numbers,
            'formatted_result': result,
            'count': len(card_numbers)
        })
        
    except ValueError as e:
        return jsonify({
            'success': False,
            'error': f'Invalid input: {str(e)}'
        }), 400
    except Exception as e:
        return jsonify({
            'success': False,
            'error': f'Server error: {str(e)}'
        }), 500

@app.route('/health')
def health():
    """Health check endpoint."""
    return jsonify({'status': 'healthy', 'service': 'Credit Card Generator'})

if __name__ == '__main__':
    print("🚀 Starting Credit Card Generator Web App...")
    print("📚 Educational tool for learning purposes only!")
    print("🌐 Open http://localhost:5001 in your browser")
    print("⚠️  Remember: These are random numbers for testing/learning only!")
    
    app.run(debug=True, host='0.0.0.0', port=5001)
