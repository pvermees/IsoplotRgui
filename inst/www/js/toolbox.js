// replacements for $.isNumeric and $.type, which were removed in jQuery 4
function isNumeric(x){
    return (typeof x === 'number' || typeof x === 'string') &&
        !isNaN(x - parseFloat(x));
}

function isObject(x){
    return Object.prototype.toString.call(x) === '[object Object]';
}

function check(x,val){
    if (x === undefined || x === null || String(x).trim() === '') return(val);
    var num = Number(x);
    return isNaN(num) ? val : num;
}

function truefalse(id){
    return $(id).prop('checked');
}

function getOption(id){
    var val = $('option:selected', $(id)).prop('value');
    var out = isNaN(val) ? val : parseInt(val);
    return(out);
}

function setOption(id, val) {
    $(id + ' option[value="' + val + '"]').prop('selected', 'selected');
}

function getRadio(name){
    return $('input[name="' + name + '"]:checked').val();
}

function setRadio(name, val) {
    $('input[name="' + name + '"][value="' + val +'"]').prop('checked', true);
}

function getNumber(id, def){
    var x = Number($(id).val());
    return isNaN(x) && typeof(def) !== 'undefined'? def : x;
}

function getInt(id){
    return(parseInt($(id).val()));
}

function getSignificantDigits(x){
    var n = Math.abs(String(x).replace(".", "")); //remove decimal and make positive
    if (n == 0) return 0;
    var out = Math.floor(Math.log(n) / Math.log(10)) + 1;
    return Math.max(2,out);
}

function setSignificantDigits(x,n){
    return Number.parseFloat(x).toPrecision(n);
}

// temporary fix for migration from 4.4 to 5.0
function cleanbool(n){
    if (!isObject(n)){
	if (n==='TRUE'){
	    return(true);
	} else if (n==='FALSE'){
	    return(false);
	} else if (n==="'black'"){
	    return("#000000");
	} else if (n==="rgb(0,1,1,0.5)"){
	    return("#00FFFF");
	} else {
	    return(n);
	}
    } else {
	for (var k in n){
	    n[k] = cleanbool(n[k]);
	}
	return(n)
    }
}

function patchJSON(n,o){
    if (!isObject(o)){
        return cleanbool(n);
    }
    for (var k in o){
	if (k in n){
	    o[k] = (k==='data' | !isObject(n[k])) ?
		cleanbool(n[k]) :  patchJSON(n[k],o[k]);
	}
    }
    return o;
}
