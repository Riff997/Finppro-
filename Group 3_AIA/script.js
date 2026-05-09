    const nama          = "Lumine"      ;
    let tahunLahir      =  2005         ;
    let isStudent       =  true         ;
    const tahunSekarang =  2026         ;

    let usia            = tahunSekarang - tahunLahir        ;
    let Pesan           = "ok"                              ;

    console.log(`Halo, saya ${nama}. Saya seorang ${isStudent ? "Pelajar" : "Bukan Pelajar"}. Usia saya saat ini adalah ${usia} tahun.`) ;
    cekStatus();

    function cekStatus() {

            if (usia >= 18 && usia <= 100 ) {
            console.log("Sudah Dewasa") ;

        }   else if (usia > 0 && usia < 18  ) {
            console.log("Masih Muda")   ;

        }   else {
            console.log("Gak Jelas")    ;
        }
    } 

    console.log("")    

        tahunLahir = 2015 ;
        usia = tahunSekarang - tahunLahir ;
        console.log(`Kalau saya (${nama}). Usianya saat ini adalah ${usia} tahun. Maka:`) ;
        cekStatus();

    console.log("")

        tahunLahir = 1826 ;
        usia = tahunSekarang - tahunLahir ;
        console.log(`Padahal sebenarnya saya usianya sekarang ${usia} tahun.`) ;
        cekStatus();

    const profile = {
        namee : "Crimson Weave",
        skillsoft1 : [ "Critical Thinking" , "Communication" , "Leadership" ],
        skillhard1 : [ "TailwindCSS" , "ReactJS" , "TypeScript" ]
    } ;

    const propil = document.querySelector ('#heroName') ;
    propil.textContent = profile.namee ;

    const listSkillH = document.querySelector ('#hard-sekill');
    profile.skillhard1.forEach((skill1) => {
        
        const mainhard = document.createElement('li');
        mainhard.textContent = skill1 ;

        listSkillH.appendChild(mainhard);

        });

    const listSkillS = document.querySelector ('#soft-sekill');
    profile.skillsoft1.forEach((skill2) => {
        
        const mainsoft = document.createElement('li');
        mainsoft.textContent = skill2 ;

        listSkillS.appendChild(mainsoft);

        });

    const form = document.querySelector('#contactForm') ;
    const namaDiInput = document.querySelector ('#nama') ;
    
    
    form.addEventListener("submit", (event) => {

        const namaForm = namaDiInput.value ;
        alert(`Terima kasih ${namaForm} sudah menghubungi saya!`) ;
        event.preventDefault () ;

    } ) ; 

    const jokeText = document.getElementById("joke-text");
    const refreshBtn = document.getElementById("refresh-joke");

   async function getJoke() {
        try {
            jokeText.innerText = "Loading joke...";

            const response = await fetch("https://v2.jokeapi.dev/joke/Programming");
            const data = await response.json();

            //let displayJoke = "";
            
            if (data.type === "single") {
                jokeText.innerText = data.joke;
            } else if (data.type === "twopart") {
                jokeText.innerHTML =
                    `<span class="text-slate-700">${data.setup}</span>
                    <span class="text-blue-600">${data.delivery}</span>`;
            }
        } catch (error) {
            console.error("Error fetching joke:", error);
            jokeText.innerText = "Failed to load joke. Please try again.";
            
        }
    }


    refreshBtn.addEventListener('click', getJoke) ;


    getJoke() ;

        let clickCount = 0;

        function cycleProfileTheme(event) {
            if(event) event.stopPropagation();
            const header = document.getElementById('header-bg');
            
            clickCount++;
            if (clickCount > 2) clickCount = 0;

            header.classList.remove('red-mode', 'blue-mode');

            if (clickCount === 1) {
                header.classList.add('red-mode');
            } else if (clickCount === 2) {
                header.classList.add('blue-mode');
            }
        }

        function selectCard(event, element) {
            event.stopPropagation();
            const allCards = document.querySelectorAll('.card-project');
            
            allCards.forEach(card => card.classList.remove('active-red', 'active-blue'));

            if (clickCount === 1) {
                element.classList.add('active-red');
            } else if (clickCount === 2) {
                element.classList.add('active-blue');
            } else {
                element.classList.add('active-blue'); 
            }
        }


        document.addEventListener('click', () => {
            document.querySelectorAll('.card-project').forEach(card => {
                card.classList.remove('active-red', 'active-blue');
            });
        });