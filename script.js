var y = document.getElementById('year');
if (y) {
    y.textContent = new Date().getFullYear();
}

var s = document.querySelector('footer small');
if (s) {
    s.textContent += ' - ' + new Date().toLocaleDateString('fr-FR');
}

var imgs = document.querySelectorAll('img');
for (var i = 0; i < imgs.length; i++) {
    imgs[i].onclick = function () {
        alert(this.alt || 'Image');
    };
}

var list = document.getElementById('concert-list');
var inp = document.getElementById('item-input');
var btn = document.getElementById('add-item');

var items = ['Paris - 12/03/2025', 'Lyon - 20/03/2025', 'Marseille - 28/03/2025'];

function draw() {
    if (!list) return;
    var h = '';
    for (var i = 0; i < items.length; i++) {
        h += '<li class="list-item"><span>' + items[i] + '</span>' +
             ' <button class="delete-btn" onclick="delItem(' + i + ')">Supprimer</button></li>';
    }
    list.innerHTML = h;
}

function delItem(i) {
    items.splice(i, 1);
    draw();
}

if (btn && inp && list) {
    btn.onclick = function () {
        var v = inp.value.trim();
        if (!v) {
            alert("Écris quelque chose avant d'ajouter.");
            inp.focus();
            return;
        }
        items.push(v);
        inp.value = '';
        draw();
    };

    inp.onkeydown = function (e) {
        if (e.key === 'Enter') btn.click();
    };

    draw();
}

var f = document.getElementById('contact-form');
if (f) {
    f.onsubmit = function (e) {
        var n = document.getElementById('nom');
        var p = document.getElementById('prenom');
        var a = document.getElementById('age');
        var it = document.getElementById('interet');
        var g = document.getElementsByName('genre');
        var c = document.getElementById('cgu');

        if (!n || !n.value.trim()) {
            e.preventDefault();
            alert('Veuillez entrer votre nom.');
            if (n) n.focus();
            return false;
        }

        if (!p || !p.value.trim()) {
            e.preventDefault();
            alert('Veuillez entrer votre prénom.');
            if (p) p.focus();
            return false;
        }

        var ok = false;
        for (var i = 0; i < g.length; i++) {
            if (g[i].checked) { ok = true; break; }
        }
        if (!ok) {
            e.preventDefault();
            alert('Veuillez choisir un genre.');
            return false;
        }

        if (!a || !a.value.trim()) {
            e.preventDefault();
            alert('Veuillez entrer votre âge.');
            if (a) a.focus();
            return false;
        }

        if (!it || !it.value) {
            e.preventDefault();
            alert('Veuillez choisir un intérêt.');
            if (it) it.focus();
            return false;
        }

        if (!c || !c.checked) {
            e.preventDefault();
            alert('Vous devez accepter les conditions.');
            if (c) c.focus();
            return false;
        }

        return true;
    };
}

