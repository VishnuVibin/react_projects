import random
def number_find(l,h):
    val=random.randint(l,h)
    print(val)
    query=input("Enter :")
    if(query=="L"):
        h=val  
    elif(query=="H"):
        l=val+1
    else:
        print("I find the number")
    number_find(l,h)
lower=int(input("Enter the lowest number:"))
higher=int(input("Enter the highest number:"))

n = higher - lower + 1
guesses=0
while(n>1):
    n=(n+1)//2
    guesses+=1

print(guesses)
print(number_find(lower,higher))
