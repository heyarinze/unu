// Where each place on a card is: [latitude, longitude, community, region].
// Communities: 0 African, 1 Caribbean, 2 African American, 3 Afro-Latin, 4 Black European, 5 Afro-Asian.
window.UNU_PLACES = (() => {
  const rows = `
Nigeria|9,8|0|West Africa
Ghana|7.9,-1|0|West Africa
Senegal|14.5,-14.5|0|West Africa
Benin|9.3,2.3|0|West Africa
Sierra Leone|8.5,-11.8|0|West Africa
Mali|17,-4|0|West Africa
Liberia|6.4,-9.4|0|West Africa
Togo|8.6,.9|0|West Africa
Ivory Coast|7.5,-5.5|0|West Africa
Gambia|13.4,-15.4|0|West Africa
Guinea|10.4,-10.9|0|West Africa
Guinea-Bissau|12,-15|0|West Africa
Niger|17,8|0|West Africa
Burkina Faso|12.3,-1.6|0|West Africa
Mauritania|20,-10.5|0|West Africa
Cape Verde|15.1,-23.6|0|West Africa
West Africa|12,-3|0|West Africa
Saint Helena|-15.9,-5.7|0|West Africa
DR Congo|-3,23|0|Central Africa
Congo|-1,15.5|0|Central Africa
Angola|-12,17.5|0|Central Africa
Cameroon|5.5,12.5|0|Central Africa
Gabon|-.8,11.6|0|Central Africa
Chad|15,18.7|0|Central Africa
Equatorial Guinea|1.6,10.3|0|Central Africa
Central African Republic|6.6,20.9|0|Central Africa
Kenya|.5,37.9|0|East Africa
Uganda|1.4,32.3|0|East Africa
Tanzania|-6.4,34.9|0|East Africa
Rwanda|-1.9,29.9|0|East Africa
Burundi|-3.4,29.9|0|East Africa
Ethiopia|9.1,40|0|East Africa
Eritrea|15.2,39|0|East Africa
Somalia|5.2,46|0|East Africa
Djibouti|11.8,42.6|0|East Africa
Sudan|15.5,30.2|0|East Africa
East Africa|-1,36|0|East Africa
Comoros|-11.9,43.4|0|East Africa
Madagascar|-19,46.7|0|East Africa
Mauritius|-20.3,57.6|0|East Africa
Réunion|-21.1,55.5|0|East Africa
Seychelles|-4.7,55.5|0|East Africa
South Africa|-30,25|0|Southern Africa
Zimbabwe|-19,29.8|0|Southern Africa
Botswana|-22.3,24.5|0|Southern Africa
Malawi|-13.3,34.2|0|Southern Africa
Zambia|-14.5,27|0|Southern Africa
Mozambique|-17.5,36|0|Southern Africa
Namibia|-22,17|0|Southern Africa
Lesotho|-29.6,28.2|0|Southern Africa
Eswatini|-26.5,31.5|0|Southern Africa
Kalahari|-23.5,21.5|0|Southern Africa
Egypt|26.5,30|0|North Africa
Algeria|28,2.6|0|North Africa
Morocco|31.8,-6.5|0|North Africa
Tunisia|34,9.5|0|North Africa
North Africa|30,5|0|North Africa
Jamaica|18.1,-77.3|1|The Caribbean
Haiti|19,-72.6|1|The Caribbean
Trinidad|10.4,-61.3|1|The Caribbean
Suriname|4,-56|1|The Caribbean
Grenada|12.1,-61.7|1|The Caribbean
Barbados|13.2,-59.5|1|The Caribbean
Martinique|14.6,-61|1|The Caribbean
Antigua|17.1,-61.8|1|The Caribbean
Guyana|5,-59|1|The Caribbean
Guadeloupe|16.2,-61.5|1|The Caribbean
Curaçao|12.2,-69|1|The Caribbean
Belize|17.2,-88.6|1|The Caribbean
US Virgin Islands|18,-64.8|1|The Caribbean
Bahamas|24.7,-77.8|1|The Caribbean
Dominica|15.4,-61.4|1|The Caribbean
Saint Lucia|13.9,-61|1|The Caribbean
Saint Vincent|13.2,-61.2|1|The Caribbean
Saint Kitts|17.3,-62.7|1|The Caribbean
French Guiana|4,-53|1|The Caribbean
Bermuda|32.3,-64.8|1|The Caribbean
The Caribbean|16,-70|1|The Caribbean
United States|33.5,-84|2|North America
Canada|46,-75|2|North America
Brazil|-11,-45|3|Latin America
Cuba|21.8,-79|3|Latin America
Dominican Republic|18.8,-70.2|3|Latin America
Puerto Rico|18.2,-66.4|3|Latin America
Colombia|5.5,-74|3|Latin America
Mexico|19.5,-98|3|Latin America
Panama|8.6,-80|3|Latin America
Peru|-10,-76|3|Latin America
Costa Rica|9.9,-84|3|Latin America
Guatemala|15.6,-90.3|3|Latin America
Honduras|14.9,-86.5|3|Latin America
Nicaragua|12.9,-85|3|Latin America
Venezuela|7.5,-66|3|Latin America
Ecuador|-1.5,-78.5|3|Latin America
Uruguay|-33,-56|3|Latin America
United Kingdom|52.5,-1.5|4|Europe
Portugal|39.5,-8|4|Europe
France|46.6,2.4|4|Europe
Spain|40,-3.7|4|Europe
Italy|42.8,12.6|4|Europe
Germany|51,10.4|4|Europe
Turkey|38.5,29|4|Europe
India|18,76|5|Asia
Pakistan|27,67|5|Asia
Iran|30,54|5|Asia
Iraq|32,44.5|5|Asia
Oman|21,57|5|Asia
Japan|36,138|5|Asia`;
  const o = {};
  for (const r of rows.trim().split('\n')) {
    const [name, ll, g, region] = r.split('|'), [lat, lon] = ll.split(',').map(Number);
    o[name] = { lat, lon, g: +g, region };
  }
  return o;
})();
