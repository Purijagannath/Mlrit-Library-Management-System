
angular.module('mlritAppStudent', [])
.controller('StudentCtrl', ['StorageService', function(StorageService){
  var vm=this;
  vm.books = (localStorage.getItem('mlrit_books_v3')) ? JSON.parse(localStorage.getItem('mlrit_books_v3')) : [];
  vm.q='';
  vm.filter={category:'',status:''};
  vm.customFilter=function(item){
    if(vm.filter.category && item.category!==vm.filter.category) return false;
    if(vm.filter.status && item.status!==vm.filter.status) return false;
    if(vm.q){var q=vm.q.toLowerCase(); return (item.title+' '+item.author).toLowerCase().indexOf(q)!==-1}
    return true;
  };
  vm.request=function(id){alert('Request sent for book ID '+id+' (frontend demo)');};
  vm.viewIssued=function(){vm.books = vm.books.filter(b=>b.status==='issued');};
}]);
