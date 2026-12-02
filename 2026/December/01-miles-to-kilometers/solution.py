
def convert_to_km(miles):
    return round(miles * 1.60934, 2)


# Tests
print(convert_to_km(1))
# Expected: 1.61

print(convert_to_km(21))
# Expected: 33.8

print(convert_to_km(3.5))
# Expected: 5.63

print(convert_to_km(0))
# Expected: 0

print(convert_to_km(0.621371))
# Expected: 1.0
