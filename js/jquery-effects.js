/* ==========================================================
   TECHNOVA - jQuery effects
   1. Animated progress meters           (.animate)
   2. Animated statistic counters        (.animate with step)
   3. Cards reveal on scroll             (.animate)
   4. Accordion / FAQ                    (.slideToggle)
   5. Gallery fadeIn, filter + lightbox  (.fadeIn / .fadeOut)
   ========================================================== */
$(function () {

  /* helper: is the element visible in the viewport? */
  function inView($el) {
    var top = $(window).scrollTop();
    var bottom = top + $(window).height();
    var elTop = $el.offset().top;
    return elTop + 40 < bottom && elTop + $el.outerHeight() > top;
  }

  /* ---- 1. progress meters: width animates to data-level ---- */
  function runMeters() {
    $(".meter-fill").each(function () {
      var $bar = $(this);
      if (!$bar.data("done") && inView($bar)) {
        $bar.data("done", true);
        $bar.animate({ width: $bar.data("level") + "%" }, 1400);
      }
    });
  }

  /* ---- 2. statistic counters: number counts up ---- */
  function runCounters() {
    $(".counter").each(function () {
      var $c = $(this);
      if (!$c.data("done") && inView($c)) {
        $c.data("done", true);
        var target = parseInt($c.data("target"), 10);
        var suffix = $c.data("suffix") || "";
        $({ n: 0 }).animate({ n: target }, {
          duration: 1800,
          easing: "swing",
          step: function (now) { $c.text(Math.floor(now) + suffix); },
          complete: function () { $c.text(target + suffix); }
        });
      }
    });
  }

  /* ---- 3. reveal cards with a gentle rise + fade ---- */
  var $reveal = $(".reveal").css({ opacity: 0, position: "relative", top: 28 });
  function runReveal() {
    $reveal.each(function (i) {
      var $el = $(this);
      if (!$el.data("done") && inView($el)) {
        $el.data("done", true);
        $el.delay((i % 4) * 90).animate({ opacity: 1, top: 0 }, 600);
      }
    });
  }

  function onScrollEffects() { runMeters(); runCounters(); runReveal(); }
  $(window).on("scroll resize", onScrollEffects);
  onScrollEffects();

  /* ---- 4. accordion with slideToggle ---- */
  $(".acc-btn").on("click", function () {
    var $btn = $(this);
    $btn.toggleClass("open");
    $btn.attr("aria-expanded", $btn.hasClass("open"));
    $btn.next(".acc-panel").slideToggle(300);
  });

  /* ---- 5. gallery ---- */
  var $items = $(".gallery-item");
  if ($items.length) {
    // fadeIn one after another when the page loads
    $items.hide().each(function (i) {
      $(this).delay(i * 120).fadeIn(700);
    });

    // category filter
    $(".filter-btn").on("click", function () {
      var cat = $(this).data("filter");
      $(".filter-btn").removeClass("active");
      $(this).addClass("active");
      $items.stop(true, true).hide();
      var $show = cat === "all" ? $items : $items.filter('[data-cat="' + cat + '"]');
      $show.each(function (i) { $(this).delay(i * 80).fadeIn(500); });
    });

    // lightbox
    var $box = $(
      '<div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">' +
      '<button class="lb-btn lb-close" aria-label="Close">\u2715</button>' +
      '<button class="lb-btn lb-prev" aria-label="Previous image">\u2039</button>' +
      '<button class="lb-btn lb-next" aria-label="Next image">\u203A</button>' +
      '<img src="" alt=""><p></p></div>').appendTo("body");
    var current = 0;

    function visibleItems() { return $items.filter(function () { return $(this).css("display") !== "none"; }); }

    function showImage(index) {
      var list = visibleItems();
      if (!list.length) { return; }
      current = (index + list.length) % list.length;
      var $img = list.eq(current).find("img");
      $box.find("img").hide().attr({ src: $img.attr("src"), alt: $img.attr("alt") }).fadeIn(300);
      $box.find("p").text(list.eq(current).find("figcaption").text());
    }
    function openBox(el) {
      var list = visibleItems();
      showImage(list.index(el));
      $box.css("display", "flex").hide().fadeIn(250);
      $("body").css("overflow", "hidden");
    }
    function closeBox() { $box.fadeOut(200); $("body").css("overflow", ""); }

    $items.on("click", function () { openBox(this); });
    $items.on("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBox(this); } });
    $box.on("click", function (e) { if (e.target === this) { closeBox(); } });
    $box.find(".lb-close").on("click", closeBox);
    $box.find(".lb-prev").on("click", function () { showImage(current - 1); });
    $box.find(".lb-next").on("click", function () { showImage(current + 1); });
    $(document).on("keydown", function (e) {
      if ($box.is(":hidden")) { return; }
      if (e.key === "Escape") { closeBox(); }
      if (e.key === "ArrowLeft") { showImage(current - 1); }
      if (e.key === "ArrowRight") { showImage(current + 1); }
    });
  }
});
