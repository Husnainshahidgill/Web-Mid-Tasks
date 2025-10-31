$(function () {
  if (!$('.cv-page').length) return;

  const OPEN_CLASS = 'js-open';

  function openSection($sec) {
    const $header = $sec.find('.cv-header');
    const $content = $sec.find('.content');
    const $chev = $sec.find('.chev');

    $sec.addClass(OPEN_CLASS);
    $header.attr('aria-expanded', 'true');
    $content.attr('aria-hidden', 'false');

    const h = $content.get(0).scrollHeight;
    $content.stop(true).css({
      maxHeight: h + 'px',
      opacity: 1,
      transform: 'translateY(0)',
    });

    if ($chev.length) $chev.css('transform', 'rotate(90deg)');
  }

  function closeSection($sec) {
    const $header = $sec.find('.cv-header');
    const $content = $sec.find('.content');
    const $chev = $sec.find('.chev');

    $sec.removeClass(OPEN_CLASS);
    $header.attr('aria-expanded', 'false');
    $content.attr('aria-hidden', 'true');

    $content.stop(true).css({
      maxHeight: 0,
      opacity: 0,
      transform: 'translateY(-4px)',
    });

    if ($chev.length) $chev.css('transform', '');
  }

  $('.cv-section').each(function () {
    const $sec = $(this);
    const $header = $sec.find('.cv-header');
    const $content = $sec.find('.content');

    $header.attr('role', 'button');
    $header.attr('tabindex', $header.attr('tabindex') || '0');
    $header.attr('aria-expanded', 'false');
    $content.attr('aria-hidden', 'true');

    closeSection($sec);

    $sec.data('toggled', false);

    $sec.on('mouseenter', function () {
      if (!$sec.data('toggled')) openSection($sec);
    });
    $sec.on('mouseleave', function () {
      if (!$sec.data('toggled')) closeSection($sec);
    });

    $header.on('click', function () {
      const toggled = !$sec.data('toggled');
      $sec.data('toggled', toggled);
      toggled ? openSection($sec) : closeSection($sec);
    });

    $header.on('keydown', function (e) {
      if (
        e.key === 'Enter' ||
        e.key === ' ' ||
        e.keyCode === 13 ||
        e.keyCode === 32
      ) {
        e.preventDefault();
        const toggled = !$sec.data('toggled');
        $sec.data('toggled', toggled);
        toggled ? openSection($sec) : closeSection($sec);
      }
    });

    $header.on('focusin', function () {
      if (!$sec.data('toggled')) openSection($sec);
    });
    $header.on('focusout', function () {
      setTimeout(function () {
        if (!$sec.data('toggled') && !$header.is(':focus')) closeSection($sec);
      }, 0);
    });
  });

  let resizeTimer;
  $(window).on('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      $('.cv-section.' + OPEN_CLASS + ' .content').each(function () {
        const content = this;
        content.style.maxHeight = content.scrollHeight + 'px';
      });
    }, 100);
  });
});
