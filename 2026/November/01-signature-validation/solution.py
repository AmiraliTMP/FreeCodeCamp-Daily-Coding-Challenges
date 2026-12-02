
def verify(message, key, signature):
    def calculate_value(string):
        total = 0

        for char in string:
            code = ord(char)

            if 97 <= code <= 122:
                # Lowercase letters: a = 1, z = 26
                total += code - 96
            elif 65 <= code <= 90:
                # Uppercase letters: A = 27, Z = 52
                total += code - 38

        return total

    return calculate_value(message) + calculate_value(key) == signature


# Tests
print(verify("foo", "bar", 57))
# Expected: True

print(verify("foo", "bar", 54))
# Expected: False

print(verify("freeCodeCamp", "Rocks", 238))
# Expected: True

print(verify("Is this valid?", "No", 210))
# Expected: False

print(verify("Is this valid?", "Yes", 233))
# Expected: True

print(
    verify("Check out the freeCodeCamp podcast,", "in the mobile app", 514)
)
# Expected: True
