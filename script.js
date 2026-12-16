$(function () {
  /* ==========================================
     UYGULAMA 1: Sepet İşlemleri
     ========================================== */
  let adet = 0;
  let toplam = 0;

  function guncelle() {
    $('#adet').text(adet);
    $('#toplam').text(toplam);
  }

  $('.ekle').on('click', function () {
    const kart = $(this).closest('.kart');
    kart.addClass('secili');
    adet++;
    toplam += kart.data('fiyat');
    guncelle();
  });

  $('#temizle').on('click', function () {
    adet = 0;
    toplam = 0;
    $('.kart').removeClass('secili');
    guncelle();
  });

  /* ==========================================
     UYGULAMA 2: Kategori Filtresi ve Detay
     ========================================== */
  $('.filtre').on('click', function () {
    const secim = $(this).data('kategori');
    $('.filtre').removeClass('aktif');
    $(this).addClass('aktif');

    $('.kart').hide();
    if (secim === 'hepsi') {
      $('.kart').fadeIn(300);
    } else {
      $('.kart[data-kategori="' + secim + '"]').fadeIn(300);
    }
  });

  $('.detay-dugme').on('click', function () {
    $(this).siblings('.detay').slideToggle(200);
  });

  /* ==========================================
     UYGULAMA 3: Sipariş Notları Listesi
     ========================================== */
  function say() {
    const toplamNot = $('#liste li').length;
    const biten = $('#liste li.bitti').length;
    $('#toplamNot').text(toplamNot);
    $('#kalan').text(toplamNot - biten);
  }

  // Form gönderilince yeni not eklenir
  $('#form').on('submit', function (olay) {
    olay.preventDefault();
    const metin = $('#yeni').val().trim();

    if (metin === '') {
      $('#uyari').slideDown(200).delay(1500).slideUp(200);
      return;
    }

    const satir = $('<li></li>');
    satir.append($('<span class="metin"></span>').text(metin));
    satir.append('<button type="button" class="sil">Sil</button>');
    satir.hide().appendTo('#liste').slideDown(200);

    $('#yeni').val('').focus();
    say();
  });

  // Nota tıklanınca tamamlandı işareti açılıp kapanır
  $('#liste').on('click', '.metin', function () {
    $(this).closest('li').toggleClass('bitti');
    say();
  });

  // Sil düğmesine tıklanınca not kayarak silinir
  $('#liste').on('click', '.sil', function () {
    $(this).closest('li').slideUp(200, function () {
      $(this).remove();
      say();
    });
  });
});