// 스크롤이 되면 헤더 모양이 바뀜
const header = document.querySelector('header')

window.addEventListener('scroll', function(){
  // if(window.scrollY > 300){
  //   header.classList.add('on')
  // } else {
  //   header.classList.remove('on')
  // }

  header.classList.toggle('on', window.scrollY > 300 )
  // element.classList.toggle('클라스이름', 조건)  
})

// 섹션 이동 함수
function moveToSection(target){
  target.scrollIntoView({behavior:"smooth"})
}

// 헤더 버튼
const menuItems = document.querySelectorAll('nav ul > li > a')

menuItems.forEach(function(item,idx){
  item.onclick = function(e){
    e.preventDefault();  //a태그의 기본 속성을 막아줌
    // 1 - document.querySelector(`#s${idx+1}`).scrollIntoView({behavior:"smooth"})

    const target = document.querySelector(this.getAttribute('href'))
    // 2 - target.scrollIntoView({behavior:"smooth"})
    
    moveToSection(target)  // 3 - 함수를 만든 뒤 불러옴
  }
})

// 아래로 가기 버튼
/* 
for ( let i = 1 ; i < 6 ; i++ ){
  document.querySelector(`#s${i} .btnDown`).onclick = function(){
    // document.querySelector(`#s${i+1}`).scrollIntoView({behavior:"smooth"}) 
    
    const target = document.querySelector(`#s${i+1}`)
    moveToSection(target)
  }
}
*/
document.querySelectorAll('.btnDown').forEach(function(btn){
  btn.addEventListener('click',function(){
    const nextSection = this.closest('section').nextElementSibling;
    moveToSection(nextSection)

    // closest('section') -  this부터 시작해서 가장 가까운 section요소를 찾아줘! (부모방향으로 올라가면서 가장 가까운 section을 찾음)
  })
})


//모바일일 때 슬라이드 메뉴 - 햄버거 버튼
const mob_btn = document.querySelector('.trigger')

mob_btn.addEventListener('click', (a)=>{
  a.preventDefault(); // 제일 위로 올라가는 속성을 막아줌
  header.classList.toggle('open')
})