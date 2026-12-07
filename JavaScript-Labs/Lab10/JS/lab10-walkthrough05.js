$(function () {
    var img = $('<img src="images/art/thumbs/13030.jpg" >');
    var panel = $('.panel');

    panel.after(img);
    panel.before(img);
    panel.append(img);
    panel.prepend(img);
    img.appendTo(panel);
    img.prependTo(panel);
    img.insertBefore(panel);
});