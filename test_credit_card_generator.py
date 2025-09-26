#!/usr/bin/env python3
"""
Test file for credit_card_generator.py

This demonstrates basic testing concepts for educational purposes.
To run: pip install pytest && pytest test_credit_card_generator.py
"""

import re
from credit_card_generator import generate_card_number



def test_generate_card_number_length():
    """Test that generated card numbers are exactly 16 digits long."""
    card_number = generate_card_number()
    assert len(card_number) == 16, f"Expected 16 digits, got {len(card_number)}"


def test_generate_card_number_only_digits():
    """Test that generated card numbers contain only digits."""
    card_number = generate_card_number()
    assert card_number.isdigit(), f"Card number should only contain digits: {card_number}"


def test_generate_card_number_format():
    """Test that generated card numbers match the expected format."""
    card_number = generate_card_number()
    # Should match exactly 16 digits
    assert re.match(r'^\d{16}$', card_number), f"Card number format invalid: {card_number}"


def test_generate_card_number_uniqueness():
    """Test that multiple generated numbers are different (highly likely with random generation)."""
    # Generate multiple numbers and check they're not all the same
    numbers = [generate_card_number() for _ in range(10)]
    unique_numbers = set(numbers)
    
    # With true randomness, getting 10 identical 16-digit numbers is virtually impossible
    assert len(unique_numbers) > 1, "Generated numbers should be unique (or at least vary)"


def test_generate_card_number_leading_zeros():
    """Test that leading zeros are preserved in the output."""
    # Since we're generating random numbers, we can't guarantee leading zeros
    # but we can test that the format function works correctly by checking length
    card_number = generate_card_number()
    assert len(card_number) == 16, "Leading zeros should be preserved to maintain 16 digits"


def test_multiple_generation_consistency():
    """Test that the generation function is consistent in its output format."""
    for _ in range(5):
        card_number = generate_card_number()
        assert len(card_number) == 16
        assert card_number.isdigit()
        assert not card_number.startswith('-')  # Should never be negative


if __name__ == "__main__":
    # Run tests directly if this file is executed
    print("Running credit card generator tests...")
    
    try:
        test_generate_card_number_length()
        print("✓ Length test passed")
        
        test_generate_card_number_only_digits()
        print("✓ Digits only test passed")
        
        test_generate_card_number_format()
        print("✓ Format test passed")
        
        test_generate_card_number_uniqueness()
        print("✓ Uniqueness test passed")
        
        test_generate_card_number_leading_zeros()
        print("✓ Leading zeros test passed")
        
        test_multiple_generation_consistency()
        print("✓ Consistency test passed")
        
        print("\n🎉 All tests passed!")
        
    except AssertionError as e:
        print(f"❌ Test failed: {e}")
    except Exception as e:
        print(f"❌ Unexpected error: {e}")
