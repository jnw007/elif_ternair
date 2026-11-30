const names = ['Otman', 'Jana', 'Tyrone', 'Kurt'];
const stad = ['Amsterdam', 'Alkmaar', 'Zaanstad', 'Hoofddorp'];

//ifelse
for (let i = 0; i < names.length; i++) {
    if (stad[i] === stad[1]){
        console.log (names[i], 'woont in dezelfde stad als ik (ifel)');
    }
    else{
        console.log (names[i], 'woont niet in dezelfde stad als ik (ifel)')
    }
}

//ternaire vergelijking
for (let i = 0; i < names.length; i++) {
    console.log(
        names[i],
        stad[i] === stad[1]
            ? 'woont in dezelfde stad als ik (ternair)'
            : 'woont niet in dezelfde stad als ik (ternair)'
    );
}
