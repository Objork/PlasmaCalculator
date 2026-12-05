// this function hides all the planet input divs but only shows selected one.

 function enableBrand(selectedOption){
  if(selectedOption.value==1){
    document.getElementById("mercuryDiv").classList.remove('noneMercury')
    document.getElementById("venusDiv").classList.add('noneVenus')
    document.getElementById("earthDiv").classList.add('noneEarth')
    document.getElementById("marsDiv").classList.add('noneMars')
    document.getElementById("jupiterDiv").classList.add('noneJupiter')
    document.getElementById("saturnDiv").classList.add('noneSaturn')
    document.getElementById("uranusDiv").classList.add('noneUranus')
    document.getElementById("neptuneDiv").classList.add('noneNeptune')        
}

else if(selectedOption.value==2){
  document.getElementById("venusDiv").classList.remove('noneVenus')
  document.getElementById("mercuryDiv").classList.add('noneMercury')
  document.getElementById("earthDiv").classList.add('noneEarth')
  document.getElementById("marsDiv").classList.add('noneMars')
  document.getElementById("jupiterDiv").classList.add('noneJupiter')
  document.getElementById("saturnDiv").classList.add('noneSaturn')
  document.getElementById("uranusDiv").classList.add('noneUranus')
  document.getElementById("neptuneDiv").classList.add('noneNeptune')        
}
   else if(selectedOption.value==3){
        document.getElementById("earthDiv").classList.remove('noneEarth')
        document.getElementById("mercuryDiv").classList.add('noneMercury')
        document.getElementById("venusDiv").classList.add('noneVenus')
        document.getElementById("marsDiv").classList.add('noneMars')
        document.getElementById("jupiterDiv").classList.add('noneJupiter')
        document.getElementById("saturnDiv").classList.add('noneSaturn')
        document.getElementById("uranusDiv").classList.add('noneUranus')
        document.getElementById("neptuneDiv").classList.add('noneNeptune')        
    }
    else if(selectedOption.value==4){
        document.getElementById("marsDiv").classList.remove('noneMars')
        document.getElementById("mercuryDiv").classList.add('noneMercury')
        document.getElementById("venusDiv").classList.add('noneVenus')
        document.getElementById("earthDiv").classList.add('noneEarth')
        document.getElementById("jupiterDiv").classList.add('noneJupiter')
        document.getElementById("saturnDiv").classList.add('noneSaturn')
        document.getElementById("uranusDiv").classList.add('noneUranus')
        document.getElementById("neptuneDiv").classList.add('noneNeptune')
    }
    else if(selectedOption.value==5){
        document.getElementById("jupiterDiv").classList.remove('noneJupiter')
        document.getElementById("mercuryDiv").classList.add('noneMercury')
        document.getElementById("venusDiv").classList.add('noneVenus')
        document.getElementById("earthDiv").classList.add('noneEarth')
        document.getElementById("marsDiv").classList.add('noneMars')
        document.getElementById("saturnDiv").classList.add('noneSaturn')
        document.getElementById("uranusDiv").classList.add('noneUranus')
        document.getElementById("neptuneDiv").classList.add('noneNeptune')
    }
    else if(selectedOption.value==6){
      document.getElementById("saturnDiv").classList.remove('noneSaturn')
      document.getElementById("mercuryDiv").classList.add('noneMercury')
      document.getElementById("venusDiv").classList.add('noneVenus')
      document.getElementById("earthDiv").classList.add('noneEarth')
      document.getElementById("marsDiv").classList.add('noneMars')
      document.getElementById("jupiterDiv").classList.add('noneJupiter')
      document.getElementById("uranusDiv").classList.add('noneUranus')
      document.getElementById("neptuneDiv").classList.add('noneNeptune')
    }
    else if(selectedOption.value==7){
        document.getElementById("uranusDiv").classList.remove('noneUranus')
        document.getElementById("mercuryDiv").classList.add('noneMercury')
        document.getElementById("venusDiv").classList.add('noneVenus')
        document.getElementById("earthDiv").classList.add('noneEarth')
        document.getElementById("marsDiv").classList.add('noneMars')
        document.getElementById("jupiterDiv").classList.add('noneJupiter')
        document.getElementById("saturnDiv").classList.add('noneSaturn')
        document.getElementById("neptuneDiv").classList.add('noneNeptune')
      }
    else if(selectedOption.value==8){
        document.getElementById("neptuneDiv").classList.remove('noneNeptune')
        document.getElementById("mercuryDiv").classList.add('noneMercury')
        document.getElementById("venusDiv").classList.add('noneVenus')
        document.getElementById("earthDiv").classList.add('noneEarth')
        document.getElementById("marsDiv").classList.add('noneMars')
        document.getElementById("jupiterDiv").classList.add('noneJupiter')
        document.getElementById("saturnDiv").classList.add('noneSaturn')
        document.getElementById("uranusDiv").classList.add('noneUranus')
    }

 }

const PLANETS = {
    mercury: {
        title: "MERCURY", 
        name: "Mercury", 
        btn: "plotBtnMercury", 
        suffix: "Mer", 
        bz_sbt: 1.5724e-07, 
        xNose: 1.4, 
        bsFixed: null, 
        drawMP: true, 
        range: 4, 
        dtick: 5,
        color: "#ABACAB",
    },
    venus: {
        title: "VENUS", 
        name: "Venus",
        btn: "plotBtnVenus",
        suffix: "Ven",
        bz_sbt: 8.5173e-08,
        xNose: 1.1,
        bsFixed: 0.788,
        drawMP: false,
        range: 3,
        dtick: 5,
        color: "#C09932",
    },
    earth: {
        title: "EARTH", 
        name: "Earth",
        btn: "plotBtn",
        suffix: "",
        bz_sbt: 6.1324e-08,
        xNose: 10,
        bsFixed: null,
        drawMP: true,
        range: 20,
        dtick: 5,
        color: "#3461E5",
    },
    mars: {
        title: "MARS", 
        name: "Mars",
        btn: "plotBtnMars",
        suffix: "M",
        bz_sbt: 4.0345e-08,
        xNose: 1.1,
        bsFixed: 0.55,
        drawMP: false,
        range: 4,
        dtick: 5,
        color: "#BA6E15",
    },
    jupiter: {
        title: "JUPITER", 
        name: "Jupiter",
        btn: "plotBtnJupiter",
        suffix: "J",
        bz_sbt: 1.1793e-08,
        xNose: 41,
        bsFixed: null,
        drawMP: true,
        range: 150,
        dtick: 25,
        color: "#BA7",
    },
    saturn: {
        title: "SATURN", 
        name: "Saturn",
        btn: "plotBtnSaturn",
        suffix: "S",
        bz_sbt: 6.4281e-09,
        xNose: 19,
        bsFixed: null,
        drawMP: true,
        range: 60,
        dtick: 15,
        xdtick: 15,
        color: "#BABACA",
    },
    uranus: {
        title: "URANUS", 
        name: "Uranus",
        btn: "plotBtnUranus",
        suffix: "U",
        bz_sbt: 3.194e-09,
        xNose: 24,
        bsFixed: null,
        drawMP: true,
        range: 60,
        dtick:15,
        xdtick: 15,
        color: "#ABD1D8",
    },

    neptune: {
        title: "NEPTUNE", // SETS THE TITLE OF THE PLOT
        name: "Neptune", // SETS THE NAME OF THE PLANET
        btn: "plotBtnNeptune", // SETS THE ID OF THE BUTTON TO PLOT THE PLANET
        suffix: "N", // SETS THE SUFFIX FOR THE INPUT ELEMENTS
        bz_sbt: 2.0374e-09, // SETS THE MAGNETIC FIELD STRENGTH OF THE PLANET
        xNose: 23, // SETS THE NOSE OF THE MAGNETOPAUSE IN PLANETARY RADII
        bsFixed: null, // SETS THE FIXED BOW SHOCK POSITION IN PLANETARY RADII (NULL IF NOT FIXED)
        drawMP: true, // SETS WHETHER TO DRAW THE MAGNETOPAUSE OR NOT
        range: 60, // SETS THE RANGE OF THE PLOT IN PLANETARY RADII
        dtick: 15, // SETS THE TICK INTERVAL FOR THE Y-AXIS
        xdtick: 15, // SETS THE TICK INTERVAL FOR THE X-AXIS
        color: "#5CA1E5", // SETS THE COLOR OF THE PLANET IN HEX FORMAT
    },
}

function drawPlanet(planet, u_sw, n_sw, ro, kappa, ecc, bs) {
    const p_dyn=(1.67e-27)*((u_sw*1e3)**2)*(n_sw*1e6)
    const muu=4*Math.PI*1E-7
    const bz=Math.sqrt(2*muu*p_dyn*kappa)

    const B_surf_mag_equator=0.5*planet.bz_sbt*(planet.xNose**3); 
    const x_nose=(2*B_surf_mag_equator/bz)**(1/3);

    const ro_term=ro*x_nose;
    const lamda=ro_term/(Math.sqrt(2*x_nose));
    const x_o_mp=x_nose-(lamda**2)/2;

    const x_o_bs = planet.bsFixed !== null ? planet.bsFixed: bs*x_o_mp;
    const x_nose_bs=bs*x_nose
    const l_bs=(x_nose_bs-x_o_bs)*(1+ecc)

    ///Conic Bow Shock////
    const teta_max=140;
    const teta=_.range(0,teta_max*Math.PI/180,0.01);
    const cosTeta=_.map(teta, function(num){return Math.cos(num)});
    const sinTeta=_.map(teta, function(num){return Math.sin(num)});
    const ecc_x_cosTeta=_.map(cosTeta, function(a){return a*ecc});
    const ecc_x_cosTeta_One=_.map(ecc_x_cosTeta, function(addOne){return addOne+1});
    const r_bs_pre=_.map(ecc_x_cosTeta_One, function(x){return Math.pow(x,-1)});
    const r_bs=_.map(r_bs_pre, function(x){return l_bs*x});

    const carpim=_.map(r_bs, function(x, index){return cosTeta[index]*x});

    const x_bs=_.map(carpim, function(x){return x+x_o_bs});
    const y_bs=_.map(r_bs, function(x,index){return sinTeta[index]*x});

    const filtered_x = [];
    const filtered_y = [];
    for (var i = 0; i < x_bs.length; i++) {
        if (x_bs[i] > 1.1 * x_bs[0]) {
            // Skip anomaly points
            continue;
        }
        // Add non-anomaly points to filtered arrays
        filtered_x.push(-1 * x_bs[i]);
        filtered_y.push(-1 * y_bs[i]);
    }
    ///Planet shape ////
    const planet_circle = _.range(0,2*Math.PI,0.1);
    ///Magnetopause///
    const muu_tmp_MP=_.range(0,30,0.1);
    const mu_tmp_sqr=_.map(muu_tmp_MP, function(sqr){ return Math.pow(sqr,2)});
    const neg_mu_tmp_sqr=_.map(mu_tmp_sqr, function(neg){ return neg*-1});
    const lamdakareIleTopla=_.map(neg_mu_tmp_sqr, function(a){return  a+Math.pow(lamda,2)});
    const x_MP=_.map(lamdakareIleTopla, function(bol){return bol/2+x_o_mp});
    const y_MP=_.map(muu_tmp_MP, function(a){ return a*lamda});

    const data = [
        {x: filtered_x, y: y_bs, type: 'scatter', name:'Bowshock', line: {color: 'blue', width: 2}},
        {x: filtered_x, y:filtered_y, type: 'scatter', showlegend:false, name:'Bowshock', line: {color: 'blue', width: 2}},
    ];
    if (planet.drawMP) {
        data.push(
            {x: _.map(x_MP, function(x){return -1*x}), y: y_MP, type: "scatter", name: "Magnetopause", line: {color: "red", width: 2}},
            {x: _.map(x_MP, function(x){return -1*x}), y: _.map(y_MP, function(x){return -1*x}), type: "scatter", name: "Magnetopause", showlegend: false, line: {color: "red", width: 2}},
        );
    } else{
        data.push({});
    }
    data.push({
        x:_.map(planet_circle, Math.sin),
        y:_.map(planet_circle, Math.cos),
        fill:"toself",
        color:planet.color,
        fillcolor:planet.color,
        name: planet.name
    });

    const xaxis = {title: "X [R<sub>" + planet.name + "</sub>]", range: [-planet.range, planet.range]};
    if (planet.xdtick) xaxis.dtick = planet.xdtick;

    const layout = {
        title: planet.title,
        height: 800,
        width: 800,
        font: {size: 13},
        plot_bgcolor: '',
        paper_bgcolor: '#ace', 
        barmode: 'relative',
        yaxis: {title: "Y [R<sub>" + planet.name + "</sub>]", range: [-planet.range, planet.range], dtick: planet.dtick},
        xaxis: xaxis,
    };
    const config = {responsive: true};

    Plotly.newPlot("plot", data, layout, config);
}

Object.values(PLANETS).forEach((planet) => {
    const val = (n) => parseFloat(document.getElementById("Input"+n + planet.suffix).value);
    document.getElementById(planet.btn).addEventListener("click", () => {
        drawPlanet(planet, val(1), val(2), val(3), val(4), val(5), val(6));
    });
});

//// Function for the magnetosphere Max-Min input values ////////////////
function minMax(that, value){
  let min = parseFloat(that.getAttribute("min"))
  let max= parseFloat(that.getAttribute("max"))
  let val=parseFloat(value)

  if( val<min || isNaN(val)){
    return min
  } else if(val> max){
    return max
  } else {
    return val;
  }
}