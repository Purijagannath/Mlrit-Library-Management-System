(function(){
  var users = JSON.parse(localStorage.getItem('mlrit_users')) || [
    { username: "admin", password: "admin123", role: "admin", name: "Admin" },
    { username: "23R21A6688", password: "student123", role: "student", name: "G. Purijagannath", roll: "23R21A6688", branch: "CSM-B" },
    { username: "23R21A6687", password: "student123", role: "student", name: "G. Varun Aditya", roll: "23R21A6687", branch: "CSM-B" }
  ];
  localStorage.setItem('mlrit_users', JSON.stringify(users));

  function findUser(username) {
    var u = username.trim();
    return users.find(function(item){
      return item.username.toLowerCase() === u.toLowerCase();
    });
  }

  window.validateLogin = function() {
    var userInput = document.getElementById("username").value.trim();
    var passInput = document.getElementById("password").value.trim();
    var matched = findUser(userInput);
    if (!matched) {
      document.getElementById("error").innerText = "No account found. Contact library coordinator.";
      return false;
    }
    if (matched.password !== passInput) {
      document.getElementById("error").innerText = "Invalid username or password";
      return false;
    }
    var storeObj = { role: matched.role, name: matched.name || matched.username };
    if (matched.role === 'student') {
      storeObj.roll = matched.roll || matched.username;
      storeObj.branch = matched.branch || '';
    }
    localStorage.setItem('mlrit_user', JSON.stringify(storeObj));
    if (matched.role === 'admin') {
      window.location.href = "index.html";
    } else {
      window.location.href = "student.html";
    }
    return false;
  };
})();