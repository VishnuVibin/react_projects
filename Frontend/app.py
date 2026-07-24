from flask import Flask
from random_num import number_find
app=Flask(__name__)
@app.route('/home')
def home(l,h):
    return number_find(l,h)
if __name__=="__main__":
    app.run(debug=True)