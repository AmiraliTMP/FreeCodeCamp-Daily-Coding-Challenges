import re
def to_snake(camel):
    return re.sub(
        r"[A-Z]",
        lambda letter: "_" + letter.group().lower(),
        camel
    )

# Tests
print(to_snake("helloWorld"))
# Expected: hello_world

print(to_snake("myVariableName"))
# Expected: my_variable_name

print(to_snake("freecodecampDailyChallenges"))
# Expected: freecodecamp_daily_challenges
