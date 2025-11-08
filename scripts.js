$(function () {
  $(".cross").hide();
  $(".menu").hide();
  $(".hamburger").on("click", function () {
    $(".nav_list_mobail li").on("click", function () {
      $(".cross").hide();
      $(".menu").hide();
      $(".hamburger").show();
      $("body").removeClass("no-scroll");
    })
    $(".menu").slideToggle("slow", function () {
      $(".hamburger").hide();
      $(".cross").show();
      $("body").addClass("no-scroll");
    });
  });

  $(".cross").on("click", function () {
    $(".menu").slideToggle("slow", function () {
      $(".cross").hide();
      $(".hamburger").show();
      $("body").removeClass("no-scroll");
    });
  });
});
