led.enable(true)
let strip = neopixel.create(DigitalPin.P2, 24, NeoPixelMode.RGB)
strip.setBrightness(5)
strip.clear()
basic.showIcon(IconNames.Heart)
music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
basic.clearScreen()
basic.forever(function () {
    strip.showRainbow(1, 360)
    basic.pause(100)
    for (let index = 0; index <= 20; index++) {
        strip.rotate(2)
        basic.pause(100)
        strip.show()
    }
})
