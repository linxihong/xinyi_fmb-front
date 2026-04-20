import { pxToMm, mmToPx } from '@/utils/index';
const table: any = {
  width: 30,
  height: 20,
  top: 0,
  left: 0,
  zIndex: 0,
  rotate: 0,
  active: true,
  type: 'table',
  name: '表格',
  selectTd: '',
  attr: {
    value: [
      [{
        data: '',
        active: false,
        row: 0,
        col: 0,
        attr: {
          width: 'unset',
          height: 'unset',
          rowSpan: 1,
          colSpan: 1,
          type: 0,
          attrCode:'', // 属性
          attrNames:[], // 属性名
          fontFamily: 'arial',
          combinedParam: false,
          multiParams:[],
          wrapText: true, // 文本是否换行
        },
      }, {
        data: '',
        active: false,
        row: 0,
        col: 1,
        attr: {
          width: 'unset',
          height: 'unset',
          rowSpan: 1,
          colSpan: 1,
          type: 0,
          attrCode:'', // 属性
          attrNames:[], // 属性名
          fontFamily: 'arial',
          combinedParam: false,
          multiParams:[],
          wrapText: true, // 文本是否换行
        }
      },],
      [{
        data: '',
        active: false,
        row: 1,
        col: 0,
        attr: {
          width: 'unset',
          height: 'unset',
          rowSpan: 1,
          colSpan: 1,
          type: 0,
          attrCode:'', // 属性
          attrNames:[], // 属性名
          fontFamily: 'arial',
          combinedParam: false,
          multiParams:[],
          wrapText: true, // 文本是否换行
        }
      }, {
        data: '',
        active: false,
        row: 1,
        col: 1,
        attr: {
          width: 'unset',
          height: 'unset',
          rowSpan: 1,
          colSpan: 1,
          type: 0,
          attrCode:'', // 属性
          attrNames:[], // 属性名
          fontFamily: 'arial',
          combinedParam: false,
          multiParams:[],
          wrapText: true, // 文本是否换行
        }
      }]
    ],
    rowNum: 2,
    colNum: 2,
    fontSize: '14',
    color: '#000000',
    backgroundColor: null,
    transparent: true,
    lineHeight: 1,
    fontWeight: false,
    fontStyle: false,
    textDecoration: false,
    textAlign: 'left',
    borderType: 'all',
    borderBottom: '1px solid #000',
    borderTop: '1px solid #000',
    borderLeft: '1px solid #000',
    borderRight: '1px solid #000',
    borderWidth: pxToMm(1, 1),
  },
  colList: [
    {
      col: 0,
      width: 1, // 宽度所占份数
      percent: 50 // 宽度所占份数
    },
    {
      col: 1,
      width: 1, // 宽度所占份数
      percent: 50 // 宽度所占份数
    }
  ],
  completeTableColNum: 2, // 无合并单元格时表格的行数
}

export default table;
