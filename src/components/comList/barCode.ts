const barCode = {
  width: 30,
  height: 10,
  top: 0,
  left: 0,
  zIndex: 0,
  rotate: 0,
  active: true,
  type: 'barCode',
  name:'条形码',
  attr: {
    value: 'bar code',
    format: 'CODE128',
    fontSize: '14',
    color: '#000000',
    backgroundColor: null,
    transparent: true,
    displayText: false,
    fontWeight: false,
    fontStyle: false,
    textAlign: 'center',
    textPosition: 'bottom',
    textMargin: 0,
    fontFamily:'arial',
    combinedParam: false,
    multiParams:[],
    barWidth: 'fixed'
  }
}

export default barCode;
