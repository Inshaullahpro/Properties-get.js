function User (email, password){
    this._email = email,   // use _email directly
    this._password = password   // use _password directly


    Object.defineProperty(this, 'email', {
        get: function(){
            return this._email.toUpperCase()
        },
        set: function(value){
            this._email = value
        }
    });
     Object.defineProperty(this, 'password', {
        get: function(){
            return this._password.toUpperCase()
        },
        set: function(value){
            this._password = value
        }
    })
}
const chai = new User("chai@chai.com", "chai")
console.log(chai.email);       // Output: CHAI@CHAI.COM
console.log(chai.password);    // Output: CHAI




