
(function(){
  "use strict";

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2000);
  }

  /* ---------- Modal ---------- */
  var modalMask = document.getElementById('modalMask');
  var modalTitle = document.getElementById('modalTitle');
  var modalText = document.getElementById('modalText');
  var modalClose = document.getElementById('modalClose');

  function openModal(title, text){
    modalTitle.textContent = title;
    modalText.textContent = text;
    modalMask.classList.add('show');
    modalClose.focus();
  }
  function closeModal(){
    modalMask.classList.remove('show');
  }
  modalClose.addEventListener('click', closeModal);
  modalMask.addEventListener('click', function(e){
    if(e.target === modalMask){ closeModal(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modalMask.classList.contains('show')){ closeModal(); }
  });

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A'){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* ---------- Header CTA ---------- */
  var headerCta = document.getElementById('headerCta');
  var bandCta = document.getElementById('bandCta');
  function askProject(){
    openModal('项目沟通', '请准备题材方向、预算区间与预期上线时间，通过官方渠道与麻传媒剧国产团队联系，我们会在收到信息后给出初步判断。');
  }
  headerCta.addEventListener('click', askProject);
  bandCta.addEventListener('click', askProject);

  /* ---------- Filter + search ---------- */
  var grid = document.getElementById('workGrid');
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var searchInput = document.getElementById('searchInput');
  var emptyTip = document.getElementById('emptyTip');
  var currentFilter = 'all';

  function applyFilter(){
    var q = (searchInput.value || '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var cats = card.getAttribute('data-cat') || '';
      var keys = (card.getAttribute('data-key') || '') + ' ' + card.textContent;
      var matchCat = (currentFilter === 'all') || cats.indexOf(currentFilter) !== -1;
      var matchQ = q === '' || keys.toLowerCase().indexOf(q) !== -1;
      var show = matchCat && matchQ;
      card.style.display = show ? '' : 'none';
      if(show){ visible++; }
    });
    if(visible === 0){ emptyTip.classList.add('show'); }
    else { emptyTip.classList.remove('show'); }
  }

  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      filterBtns.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      applyFilter();
    });
  });

  var searchTimer = null;
  searchInput.addEventListener('input', function(){
    if(searchTimer){ clearTimeout(searchTimer); }
    searchTimer = setTimeout(applyFilter, 160);
  });

  /* ---------- Like & save ---------- */
  grid.addEventListener('click', function(e){
    var target = e.target;
    var likeBtn = target.closest ? target.closest('.like-btn') : null;
    var saveBtn = target.closest ? target.closest('.save-btn') : null;

    if(likeBtn){
      var numSpan = likeBtn.querySelector('span');
      var base = parseInt(likeBtn.getAttribute('data-count'), 10) || 0;
      if(likeBtn.classList.contains('liked')){
        likeBtn.classList.remove('liked');
        numSpan.textContent = base;
        showToast('已取消点赞');
      } else {
        likeBtn.classList.add('liked');
        numSpan.textContent = base + 1;
        showToast('感谢你的点赞');
      }
      return;
    }

    if(saveBtn){
      if(saveBtn.classList.contains('saved')){
        saveBtn.classList.remove('saved');
        saveBtn.textContent = '☆ 收藏';
        showToast('已取消收藏');
      } else {
        saveBtn.classList.add('saved');
        saveBtn.textContent = '★ 已收藏';
        showToast('已加入收藏');
      }
    }
  });

  /* ---------- FAQ ---------- */
  var faqList = document.getElementById('faqList');
  faqList.addEventListener('click', function(e){
    var q = e.target.closest ? e.target.closest('.faq-q') : null;
    if(!q){ return; }
    var item = q.parentElement;
    var isOpen = item.classList.toggle('open');
    q.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  /* ---------- Person info ---------- */
  document.addEventListener('click', function(e){
    var btn = e.target.closest ? e.target.closest('.person-btn') : null;
    if(!btn){ return; }
    var name = btn.getAttribute('data-name');
    var role = btn.getAttribute('data-role');
    openModal(name + ' · ' + role, name + '在麻传媒剧国产团队中负责' + role + '相关工作，参与国产短剧从筹备到上线的多个环节。如需进一步沟通，请通过页面底部的项目沟通入口联系。');
  });

  /* ---------- Back to top ---------- */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.pageYOffset > 400){ toTop.classList.add('show'); }
    else { toTop.classList.remove('show'); }
  }, { passive:true });
  toTop.addEventListener('click', function(){
    window.scrollTo({ top:0, behavior:'smooth' });
  });

})();
