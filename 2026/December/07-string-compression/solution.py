
def compress_string(sentence):
    words = sentence.split(" ")
    result = []

    current_word = words[0]
    count = 1

    for word in words[1:]:
        if word == current_word:
            count += 1
        else:
            result.append(
                f"{current_word}({count})" if count > 1 else current_word
            )

            current_word = word
            count = 1

    result.append(
        f"{current_word}({count})" if count > 1 else current_word
    )

    return " ".join(result)


# Tests
print(compress_string("yes yes yes please"))
# yes(3) please

print(compress_string("I have have have apples"))
# I have(3) apples

print(compress_string("one one three and to the the the the"))
# one(2) three and to the(4)

print(compress_string("route route route route route route tee tee tee tee tee tee"))
# route(6) tee(6)
