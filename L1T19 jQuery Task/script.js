/** @format */

//When the page loads, show an alert.
$(document).ready(function () {
  alert('Welcome to Leimahs!');
});

//Change the background colour when the page loads.
$(document).ready(function () {
  $('body').css('background-color', '#e07b5cff');
});

//change the styling of only one paragraph (Our Story)
$(document).ready(function () {
  $('#Story').css({
    'font-color': 'green',
    'font-style': 'italic',
    'font-size': '18px',
  });
});
//Below is code which hides each list item when clicked on
$(document).ready(function () {
  $('h1,h2,li,p,button,img').click(function () {
    $(this).fadeOut(1000);
  });
});

//Accordion style dropdown menu.
$(document).ready(function () {
  $('.dropdown li').hide();
  $('h2:contains("Menu")').hover(
    function () {
      $('.dropdown li').slideDown();
    },
    function () {
      $('.dropdown li').slideUp();
    }
  );
});

//Chained Effect to slide all the elements around while changing the background.
$(document).ready(function () {
  $('h2, p, img')
    .slideUp(1000)
    .slideDown(1000)
    .css('background-color', '#c79360ff');
});

//fadeIn and fadeOut image with buttons.
$(document).ready(function () {
  $('#fadeInBtn').click(function () {
    $('img').fadeIn(3000);
  });

  $('#fadeOutBtn').click(function () {
    $('img').fadeOut(3000);
  });

  //stop the animation button.
  $('#stopBtn').click(function () {
    $('img').stop();
  });
});

//Reference: https://www.geeksforgeeks.org/jquery/explain-the-concept-of-fade-effect-in-jquery/
//Reference: https://www.w3schools.com/howto/howto_js_accordion.asp
//Reference: https://www.w3schools.com/jquery/jquery_slide.asp
//Reference: https://www.google.com/search?q=javascript+jquery-+how+do+I+create+a+function+which+contains+a+chained+effec
//Reference: https://developers.google.com/speed/libraries/#jquery
//Reference: https://www.google.com/search?q=eat+fresh+home+style+cooked+food&sca_esv=697567e6e7f02a3e&rlz=1C1PNRB_enZA1145ZA1146&udm
