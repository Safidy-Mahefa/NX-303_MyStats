const joueursNBA = [
  { nom: "LeBron James", points: 24.4, rebonds: 7.8, passes: 8.2, totalPoints: 1710, age: 39, interceptions: 1.2 },
  { nom: "Stephen Curry", points: 28.4, rebonds: 5.0, passes: 6.3, totalPoints: 1655, age: 36, interceptions: 1.1 },
  { nom: "Giannis Antetokounmpo", points: 30.4, rebonds: 11.9, passes: 6.5, totalPoints: 2036, age: 29, interceptions: 1.3 },
  { nom: "Nikola Jokic", points: 29.6, rebonds: 12.7, passes: 10.2, totalPoints: 2071, age: 28, interceptions: 1.0 },
  { nom: "Luka Doncic", points: 32.1, rebonds: 8.6, passes: 9.8, totalPoints: 1986, age: 25, interceptions: 0.9 },
  { nom: "Jayson Tatum", points: 26.8, rebonds: 8.7, passes: 6.0, totalPoints: 1932, age: 26, interceptions: 1.1 },
  { nom: "Joel Embiid", points: 33.4, rebonds: 10.2, passes: 4.6, totalPoints: 1670, age: 29, interceptions: 1.0 },
  { nom: "Kevin Durant", points: 28.9, rebonds: 6.7, passes: 5.4, totalPoints: 1503, age: 36, interceptions: 0.8 },
  { nom: "Shai Gilgeous-Alexander", points: 32.7, rebonds: 5.0, passes: 6.4, totalPoints: 2484, age: 25, interceptions: 1.4 },
  { nom: "Anthony Davis", points: 24.8, rebonds: 12.4, passes: 3.1, totalPoints: 1440, age: 31, interceptions: 1.1 },
  { nom: "Damian Lillard", points: 25.7, rebonds: 4.4, passes: 7.1, totalPoints: 1492, age: 34, interceptions: 0.9 },
  { nom: "Jimmy Butler", points: 21.6, rebonds: 5.8, passes: 5.1, totalPoints: 1132, age: 33, interceptions: 1.6 },
  { nom: "Kawhi Leonard", points: 23.9, rebonds: 6.1, passes: 3.9, totalPoints: 1258, age: 32, interceptions: 1.8 },
  { nom: "Devin Booker", points: 27.1, rebonds: 4.5, passes: 5.8, totalPoints: 1520, age: 27, interceptions: 0.8 },
  { nom: "Trae Young", points: 26.8, rebonds: 2.9, passes: 10.9, totalPoints: 1610, age: 25, interceptions: 1.0 },
  { nom: "Ja Morant", points: 27.0, rebonds: 5.8, passes: 8.1, totalPoints: 1350, age: 24, interceptions: 1.1 },
  { nom: "Donovan Mitchell", points: 26.7, rebonds: 4.3, passes: 4.9, totalPoints: 1425, age: 27, interceptions: 1.2 },
  { nom: "Jalen Brunson", points: 25.1, rebonds: 3.6, passes: 6.5, totalPoints: 1370, age: 26, interceptions: 0.9 },
  { nom: "Kyrie Irving", points: 25.0, rebonds: 5.0, passes: 5.6, totalPoints: 1320, age: 32, interceptions: 1.1 },
  { nom: "Anthony Edwards", points: 26.3, rebonds: 5.1, passes: 4.5, totalPoints: 1455, age: 22, interceptions: 1.2 },
  { nom: "Buddy Hield", points: 11.1, rebonds: 3.2, passes: 1.6, totalPoints: 820, age: 29, interceptions: 0.6 },
  { nom: "Mason Plumlee", points: 4.5, rebonds: 6.1, passes: 1.8, totalPoints: 295, age: 32, interceptions: 0.4 },
  { nom: "Patrick Beverley", points: 10.2, rebonds: 3.8, passes: 4.1, totalPoints: 652, age: 34, interceptions: 1.3 },
  { nom: "Justin Champagnie", points: 8.8, rebonds: 5.7, passes: 1.0, totalPoints: 530, age: 22, interceptions: 0.5 },
  { nom: "Alex Sarr", points: 13.0, rebonds: 6.5, passes: 2.4, totalPoints: 689, age: 23, interceptions: 0.7 },
  { nom: "Derrick White", points: 12.5, rebonds: 3.2, passes: 4.1, totalPoints: 750, age: 28, interceptions: 1.2 },
  { nom: "RJ Barrett", points: 20.1, rebonds: 5.0, passes: 4.3, totalPoints: 1407, age: 23, interceptions: 0.9 },
  { nom: "Dejounte Murray", points: 18.6, rebonds: 4.2, passes: 6.7, totalPoints: 1210, age: 26, interceptions: 1.4 },
  { nom: "Tyrese Haliburton", points: 21.3, rebonds: 3.4, passes: 9.1, totalPoints: 1485, age: 23, interceptions: 1.5 },
  { nom: "Julius Randle", points: 19.5, rebonds: 8.2, passes: 4.3, totalPoints: 1365, age: 28, interceptions: 0.7 },
  { nom: "Christian Wood", points: 17.0, rebonds: 7.4, passes: 1.9, totalPoints: 1150, age: 26, interceptions: 0.8 },
  { nom: "Bam Adebayo", points: 19.8, rebonds: 10.5, passes: 5.0, totalPoints: 1388, age: 26, interceptions: 1.2 },
  { nom: "Fred VanVleet", points: 20.4, rebonds: 3.1, passes: 7.3, totalPoints: 1428, age: 28, interceptions: 1.3 },
  { nom: "Chris Paul", points: 14.6, rebonds: 4.5, passes: 9.2, totalPoints: 1022, age: 38, interceptions: 1.4 },
  { nom: "DeMar DeRozan", points: 25.2, rebonds: 5.0, passes: 4.3, totalPoints: 1600, age: 33, interceptions: 0.7 },
  { nom: "Mikal Bridges", points: 19.3, rebonds: 4.1, passes: 2.8, totalPoints: 1300, age: 26, interceptions: 1.3 },
  { nom: "Jrue Holiday", points: 16.5, rebonds: 3.9, passes: 6.2, totalPoints: 1120, age: 33, interceptions: 1.2 },
  { nom: "Tyrese Maxey", points: 22.7, rebonds: 3.2, passes: 4.0, totalPoints: 1450, age: 22, interceptions: 0.9 },
  { nom: "Alperen Sengun", points: 17.8, rebonds: 7.9, passes: 3.3, totalPoints: 1280, age: 21, interceptions: 0.8 },
  { nom: "Jordan Poole", points: 19.9, rebonds: 3.0, passes: 4.7, totalPoints: 1380, age: 22, interceptions: 0.9 },
  { nom: "Jalen Green", points: 20.5, rebonds: 3.5, passes: 3.2, totalPoints: 1420, age: 21, interceptions: 0.7 },
  { nom: "Evan Mobley", points: 16.8, rebonds: 8.2, passes: 2.9, totalPoints: 1125, age: 22, interceptions: 0.8 },
  { nom: "Cade Cunningham", points: 19.4, rebonds: 4.3, passes: 5.6, totalPoints: 1360, age: 21, interceptions: 0.7 },
  { nom: "Josh Giddey", points: 15.9, rebonds: 7.0, passes: 7.1, totalPoints: 1200, age: 20, interceptions: 0.9 },
  { nom: "Paolo Banchero", points: 22.1, rebonds: 7.4, passes: 4.1, totalPoints: 1487, age: 20, interceptions: 0.8 },
  { nom: "Jaden Ivey", points: 12.8, rebonds: 3.2, passes: 2.8, totalPoints: 800, age: 19, interceptions: 0.6 },
  { nom: "Davion Mitchell", points: 10.2, rebonds: 3.1, passes: 2.6, totalPoints: 650, age: 23, interceptions: 1.5 },
  { nom: "Jalen Suggs", points: 9.8, rebonds: 3.9, passes: 2.5, totalPoints: 590, age: 21, interceptions: 0.7 },
  { nom: "Josh Okogie", points: 7.2, rebonds: 3.1, passes: 1.1, totalPoints: 410, age: 24, interceptions: 0.5 },
  { nom: "Al Horford", points: 12.0, rebonds: 6.2, passes: 2.9, totalPoints: 720, age: 37, interceptions: 0.8 },
  { nom: "Malik Beasley", points: 13.4, rebonds: 3.7, passes: 2.1, totalPoints: 780, age: 26, interceptions: 0.6 },
  { nom: "Jared Vanderbilt", points: 6.1, rebonds: 4.8, passes: 1.2, totalPoints: 370, age: 26, interceptions: 0.5 },
  { nom: "Derrick Jones Jr.", points: 8.5, rebonds: 4.2, passes: 1.5, totalPoints: 480, age: 26, interceptions: 0.6 }
];


// INITIALISATION DOM
let columns = document.getElementsByTagName("th"); // toutes les têtes de colonnes
let tbody = document.querySelector(".tbody");
let thead = document.querySelector("thead")


// insertion des joueurs 
for(let value of joueursNBA){
let newTr = document.createElement("tr");
    newTr.innerHTML = `
      <td>${value.nom}</td>
      <td>${value.age}</td>
      <td>${value.points}</td>
      <td>${value.rebonds}</td>
      <td>${value.passes}</td>
      <td>${value.interceptions}</td>
      <td>${value.totalPoints}</td>`;
    tbody.appendChild(newTr);
}

let croissant = true; // par défaut 
for(let i=0 ; i<columns.length ; i++){
 columns[i].addEventListener("click", function(){
  // suppr tt les triangles 
  document.querySelectorAll(".triangle").forEach(function(el){el.remove()});
  // récuperer l'index
  let index = i;
  // récup les lignes
  let lignes = tbody.querySelectorAll("tr");
  let tab = Array.from(lignes); //convertir en tableau 
  
  //trier le tab en fonction de la colonne cliquée
  tab.sort((a,b) => {
   let valA = a.children[index].textContent.trim(); // valeur de td correspondant sans Espace 
   let valB = b.children[index].textContent.trim();
   if(! isNaN(valA) && ! isNaN(valB)){
    // convertir en int
    valA = Number(valA);
    valB = Number(valB);
   }
   if(valA > valB){return croissant ? 1 : -1}; // 1: b viens avant a ; -1 : a viens avant b
   if(valB > valA){return croissant ? -1 : 1};
   return 0; // égal 
  });
  
  //réafficher le tableau 
  tbody.innerHTML = "";
  tab.forEach((tr)=> tbody.appendChild(tr));
  
  // creation du triangle 
  const triangle = document.createElement("span");
      triangle.classList.add("triangle");
      if (croissant) {
        triangle.textContent = "▲";
        triangle.classList.add("up");
      } else {
        triangle.textContent = "▼";
        triangle.classList.add("down");
      }
      columns[i].appendChild(triangle);
  croissant = croissant ? false : true ; //pour alterner
 })
}