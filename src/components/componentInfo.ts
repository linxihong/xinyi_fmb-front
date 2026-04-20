import text from './comList/text'
import image from './comList/image'
import scroll from './comList/scroll'
import table from './comList/table'
import barCode from './comList/barCode'
import qrCode from './comList/qrCode'
import rectangle from './comList/rectangle'
import circle from './comList/circle'
import line from './comList/line'
import dataMatrix from './comList/dataMatrix'

const componentInfo =[
  text,
  image,
  scroll,
  table,
  barCode,
  qrCode,
  rectangle,
  circle,
  line,
  dataMatrix
]
const info = {
    getComInfo: function(type: string) {
        const detail = componentInfo.filter(item => item.type===type);
        return detail[0]
    }
}

export default info;
