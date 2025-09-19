
angular.module('mlritApp', [])
.factory('StorageService', function(){
  var key='mlrit_books_v3';
  function get(){
    var raw=localStorage.getItem(key);
    if(raw){try{return JSON.parse(raw)}catch(e){}}
    return [
      {id:101,title:'Data Structures and Algorithms',author:'A. Author',year:2020,category:'Computer Science',status:'available'},
      {id:102,title:'Modern Physics',author:'B. Singh',year:2018,category:'Physics',status:'issued'},
      {id:103,title:'Discrete Mathematics',author:'C. Rao',year:2019,category:'Mathematics',status:'available'},
      {id:104,title:'Introduction to JavaScript',author:'D. Patel',year:2021,category:'Computer Science',status:'available'},
      {id:105,title:'English Literature',author:'E. Kapoor',year:2015,category:'Literature',status:'issued'}
    ];
  }
  function save(list){localStorage.setItem(key,JSON.stringify(list))}
  return {get:get,save:save};
})
.controller('MainCtrl', ['StorageService', function(StorageService){
  var vm=this;
  vm.books=StorageService.get();
  vm.q='';
  vm.filter={category:'',status:''};
  vm.viewName='books';
  vm.form={};
  vm.formError='';
  vm.setActive=function(name){vm.viewName=name;vm.form={};vm.formError=''};
  vm.customFilter=function(item){
    if(vm.filter.category && item.category!==vm.filter.category) return false;
    if(vm.filter.status && item.status!==vm.filter.status) return false;
    if(vm.q){var q=vm.q.toLowerCase(); return (item.title+' '+item.author).toLowerCase().indexOf(q)!==-1}
    return true;
  };
  vm.openAdd=function(){vm.form={id:Date.now()%100000,title:'',author:'',year:new Date().getFullYear(),category:'Computer Science',status:'available'};vm.formError='';vm.setActive('books');vm.showForm=true;};
  vm.save=function(){
    var id=Number(vm.form.id);
    if(!id){vm.formError='ID must be numeric';return;}
    if(!vm.form.title || vm.form.title.length<3){vm.formError='Title too short';return;}
    var idx=vm.books.findIndex(function(b){return b.id===id});
    if(idx>=0){vm.books[idx]=angular.copy(vm.form)}else{vm.books.push(angular.copy(vm.form))}
    StorageService.save(vm.books);vm.showForm=false;vm.form={};vm.formError='';
  };
  vm.edit=function(b){vm.form=angular.copy(b);vm.showForm=true;vm.formError='';};
  vm.remove=function(id){if(confirm('Delete book?')){vm.books=vm.books.filter(function(b){return b.id!==id});StorageService.save(vm.books);}}
  vm.issue=function(id){var idx=vm.books.findIndex(b=>b.id===id); if(idx>=0){vm.books[idx].status='issued';StorageService.save(vm.books);alert('Marked as issued.')}};
  vm.returnBook=function(id){var idx=vm.books.findIndex(b=>b.id===id); if(idx>=0){vm.books[idx].status='available';StorageService.save(vm.books);alert('Marked as available.')}};
}]);
