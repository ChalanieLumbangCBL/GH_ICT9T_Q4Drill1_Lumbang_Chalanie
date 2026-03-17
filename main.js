// Consmption Classification
function con_class() {
    let kwh_class = Number(document.getElementById('kilo1').value);

    switch (true) {
        case (kwh_class >= 0 && kwh_class <= 100):
             window.alert('Lifeline Consumer : Discounted electricity rates').innerHTML = 'Lifeline Consumer : Discounted electricity rates'; break;
        case (kwh_class > 101 && kwh_class <= 200):
            window.alert('Low Consumption : Normal residential rate').innerHTML = 'Low Consumption : Normal residential rate'; break;
        case (kwh_class > 201 && kwh_class <= 300):
            window.alert('Average Consumption : Typical electricity usage').innerHTML = 'Average Consumption : Typical electricity usage'; break;
        case (kwh_class > 301 && kwh_class <= 500):
            window.alert('High Consumption : Higher electricity usage').innerHTML = 'High Consumption : Higher electricity usage'; break;
        case (kwh_class > 500):
            window.alert('Very High Consumption : Heavy electricity users').innerHTML = 'Very High Consumption : Heavy electricity users'; break;
        case (kwh_class >= -1):
            window.alert('Please input a non-negative number').innerHTML = 'Please input a non-negative number'; break;
    }
}