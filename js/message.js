const message = `My Dear Priyanka ❤️,

Happy Birthday Month! 🎉

Finally August is here...

This month is very special,
because it is the month in which
my favourite person came into this world. ❤️

I just want to say...

Thank you for coming into my life.
Thank you for every smile,
every laugh,
every memory,
and every little moment we have shared.

You make my ordinary life beautiful,

I hope this birthday month brings you
endless happiness,
good health,
success,
and everything your heart wishes for.

Keep smiling forever,
because your smile is my favourite view. 😊❤️
han tere hair se jyada achi nhi h pr han thik hi h...

I Love You So Much ❤️

Happy Birthday Month, Motuu 👑💕`;

const typing = document.getElementById("typing");

let i = 0;

function typeWriter() {

    if (i < message.length) {

        typing.innerHTML += message.charAt(i);

        i++;

        setTimeout(typeWriter, 35);

    }

}

typeWriter();