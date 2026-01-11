var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ADMINISTRASIKECAMATANBERAU_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATANBERAU_1 = format_ADMINISTRASIKECAMATANBERAU_1.readFeatures(json_ADMINISTRASIKECAMATANBERAU_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIKECAMATANBERAU_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATANBERAU_1.addFeatures(features_ADMINISTRASIKECAMATANBERAU_1);
var lyr_ADMINISTRASIKECAMATANBERAU_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATANBERAU_1, 
                style: style_ADMINISTRASIKECAMATANBERAU_1,
                popuplayertitle: 'ADMINISTRASI KECAMATAN BERAU',
                interactive: true,
    title: 'ADMINISTRASI KECAMATAN BERAU<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_0.png" /> Batu Putih<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_1.png" /> Biatan<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_2.png" /> Biduk-Biduk<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_3.png" /> Gunung Tabur<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_4.png" /> Karangan<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_5.png" /> Kelay<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_6.png" /> Maratua<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_7.png" /> Muara Wahau<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_8.png" /> Pulau Derawan<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_9.png" /> Sambaliung<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_10.png" /> Sandaran<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_11.png" /> Segah<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_12.png" /> Tabalar<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_13.png" /> Talisayan<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_14.png" /> Tanjung Redeb<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_15.png" /> Teluk Bayur<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATANBERAU_1_16.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_ADMINISTRASIKECAMATANBERAU_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_ADMINISTRASIKECAMATANBERAU_1];
lyr_ADMINISTRASIKECAMATANBERAU_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDCPUM': 'KDCPUM', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ADMINISTRASIKECAMATANBERAU_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ADMINISTRASIKECAMATANBERAU_1.set('fieldLabels', {'fid': 'inline label - always visible', 'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'KDCPUM': 'inline label - always visible', 'KDPKAB': 'inline label - always visible', 'KDPPUM': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', 'SHAPE_Area': 'inline label - always visible', });
lyr_ADMINISTRASIKECAMATANBERAU_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});