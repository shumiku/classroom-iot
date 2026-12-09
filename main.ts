input.onButtonPressed(Button.A, function () {
    告警門檻 += -1
    basic.showNumber(告警門檻)
})
input.onGesture(Gesture.Shake, function () {
    if (KSRobot_IOT.Wifi_Connection()) {
        basic.showString(KSRobot_IOT.Get_IP())
    }
})
input.onButtonPressed(Button.AB, function () {
    basic.showNumber(溫度)
})
input.onButtonPressed(Button.B, function () {
    告警門檻 += 1
    basic.showNumber(告警門檻)
})
let 溫度 = 0
let 告警門檻 = 0
KSRobot_IOT.Wifi_setup(
SerialPin.P15,
SerialPin.P8,
"帳號",
"密碼",
KSRobot_IOT.IOT_Config.STATION
)
basic.showIcon(IconNames.Heart)
let strip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB)
strip.setBrightness(30)
strip.showColor(neopixel.colors(NeoPixelColors.Blue))
告警門檻 = 30
let 告警狀態 = 0
basic.forever(function () {
    basic.pause(500)
    if (KSRobot_IOT.Wifi_Connection()) {
        KSRobot_IOT.ThingSpeak_set(
        "API-KEY",
        溫度,
        告警門檻
        )
    }
})
basic.forever(function () {
    溫度 = input.temperature()
    if (溫度 >= 告警門檻) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Red))
        告警狀態 = 1
    } else if (溫度 >= 告警門檻 - 2) {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Yellow))
        告警狀態 = 0
    } else {
        strip.setPixelColor(0, neopixel.colors(NeoPixelColors.Green))
        告警狀態 = 0
    }
    strip.show()
    basic.pause(200)
})
