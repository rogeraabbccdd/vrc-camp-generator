import ColorThief from 'colorthief'

export default class Avatar {
  constructor(layer, CANVAS_SIZE, p5, size, x, y) {
    console.log(x, y)
    this.layer = layer
    this.ctx = this.layer.canvas.getContext('2d')
    // Position
    this.x = x
    this.y = y
    // Resize ratio
    this.ratio = 0
    // Image
    this.image = null
    // Border size
    this.shadowSize = 20
    // Size
    this.size = size
    // Dominant color
    this.color = null
    this.colorPalette = null
    // Drag moving offset
    this.dragging = false
    this.dragOffsetX = 0
    this.dragOffsetY = 0
    // 快取
    this.cache = null

    this.layer.imageMode(p5.CENTER)
    this.CANVAS_SIZE = CANVAS_SIZE
    // this.x = this.CANVAS_SIZE.WIDTH / 2
    // this.y = this.CANVAS_SIZE.HEIGHT / 2

    this.p5 = p5
  }

  set() {
    // 取得圖片主色
    const colorThief = new ColorThief()
    this.color = colorThief.getColor(this.image.elt)
    this.colorPalette = colorThief.getPalette(this.image.elt)

    // 計算顯示的縮放比例
    this.ratio = Math.min(
      this.CANVAS_SIZE.WIDTH / this.image.width,
      this.CANVAS_SIZE.HEIGHT / this.image.height,
    )

    // 重置邊框快取
    this.cache = null

    this.draw()
  }

  // 建立邊框快取
  createCache() {
    if (!this.image) return

    // 如果設置沒變，使用現有快取
    if (this.cache && this.lastSize === this.size) {
      return
    }

    const w = this.image.width * this.ratio * this.size
    const h = this.image.height * this.ratio * this.size

    // 建立快取圖層
    this.cache = this.p5.createGraphics(w, h)

    const centerX = this.cache.width / 2
    const centerY = this.cache.height / 2

    this.cache.drawingContext.shadowBlur = this.shadowSize
    this.cache.drawingContext.shadowColor = 'white'
    this.cache.drawingContext.shadowOffsetX = 0
    this.cache.drawingContext.shadowOffsetY = 0
    this.cache.imageMode(this.p5.CENTER)
    // 重複疊圖加深陰影
    for (let i = 0; i < 5; i++) {
      this.cache.image(this.image, centerX, centerY, w, h)
    }
  }

  draw() {
    this.layer.clear()

    // 如果沒有圖片，則不繪製
    if (!this.image) return

    // 建立圖片邊框快取
    this.createCache()

    if (this.cache) {
      // 使用預先繪製的邊框快取
      this.layer.imageMode(this.p5.CENTER)
      this.layer.image(this.cache, this.x, this.y)
    }
  }

  drag(x, y) {
    // 計算拖曳位置
    this.x = x + this.dragOffsetX
    this.y = y + this.dragOffsetY

    // 限制頭像不要超出畫布範圍
    // const borderWidth = this.cache ? this.cache.width / 2 : 0
    // const borderHeight = this.cache ? this.cache.height / 2 : 0

    // this.x = Math.max(borderWidth, Math.min(this.CANVAS_SIZE.WIDTH - borderWidth, this.x))
    // this.y = Math.max(borderHeight, Math.min(this.CANVAS_SIZE.HEIGHT - borderHeight, this.y))
  }
}
