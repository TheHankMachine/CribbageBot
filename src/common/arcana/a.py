#line 1
import random, wordlist 

#line 2
def hangman(hw = wordlist.words[random.randint(0, len(wordlist.words)) - 1], g = [], n = 0): 
    return [
        lambda : f"the word was: {hw}\nyou win!", 
        lambda : f"the word was: {hw}\nyou have run out of guesses!", 
        lambda : hangman.__call__(
            *[
                hw, 
                *(
                    lambda x: [[*g, x], n + int(not x in list(hw))]
                ).__call__((input(''.join(['|--|\n|  |', '\n|  0', '\n| /', '|', '\\', '\n|  /', '\\'][0:n + 1]) + f"\nword: {''.join(list(map(lambda x: [x, '-'][not x in g], list(hw))))}\nguessed: {', '.join(g)}\nguess: ") + " ")[0].lower())
            ]
        )
    ]
    [
        [
            [2, 1][n > 6], 0
        ][
            all(list(map(lambda x: x in g, list(hw))))
        ]
    ].__call__()

#line 3
print(hangman())