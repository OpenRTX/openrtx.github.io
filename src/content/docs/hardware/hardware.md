---
title: "Hardware documentation"
---

This section collects all the information about the hardware and the OEM firmware of the supported devices, collected either through the various documents available on the internet or by reverse engineering.

### Table of hardware

This table provides a glance on the underlying hardware of each of the supported platforms, for a detailed description see the individual pages linked below.

| Platform          |      MCU        |     Baseband     | RF chip  | Display controller |             Non volatile memory              |     GPS     |
|-------------------|:---------------:|:----------------:|:--------:|:------------------:|:--------------------------------------------:|:-----------:|
| MD-3x0            |  STM32F405VG    | HR-C5000         | SKY72310 |      HX8302A       |              25Q128FV SPI flash              |   JS-M710   |
| MD-UV3x0          |  STM32F405VG    | HR-C6000         | AT1846S  |      HX8302A       |              25Q128FV SPI flash              |   JS-H210   |
| GDx               |   MK22FN512     | HR-C6000         | AT1846S  |       UC1701       | 25Q80BV  SPI flash +<br>AT24C512 I2C EEPROM  |      -      |
| HD1               |   MK22FN512     | HR-C6000         | AT1846S  |                    | 25Q80BV  SPI flash +<br>AT24C512 I2C EEPROM  |  ST-26-U7L  |
| DM-1801           |   MK22FN512     | HR-C6000         | AT1846S  |         ?          |                 ?                            |     ?       |
| DM-1701           |  STM32F405VG    | HR-C6000         | AT1846S  |         ?          |                 ?                            |     ?       |
| MD-9600           |  STM32F405VG    | HR-C6000         | SKY72310 |       ST7567       |              25Q128FV SPI flash              |   JS-M710   |
| T-TWR Plus        |    ESP32-S3     |  SA868S          | AT1846S  |       SH1106       |               optional microSD               |    L76K     |
| CS7000-M17        |  STM32F405VG    | HR-C6000         | SKY72310 |      ST7735R       |              25Q128FV SPI flash              | MC-1010-2RE |
| CS7000-M17 Plus   |  STM32H743VI    | HR-C6000         | SKY72310 |      ST7735R       |              25Q128FV SPI flash              | MC-1010-2RE |
| C62               |    CSK6011B     |    -             |  BK4819  |      ST7735R       |             PY25Q40HB SPI flash              |      -      |
| AT-D890UV         |  STM32U575VI    | SCT3288?         | WX4818N? |                    |          TC58CVG2S0HRAIJ SPI Flash           |   CC1167Q   |
| AT-D878UV         |  GD32F303VGT6   | SCT3258          | AT1846S  |                    |          TC58CVG0S3HRAIG SPI Flash           | BGM781N11, ATGM336H, or T3RV1-9600 |
| RT-4D             |  AT32F423CCT7   | HF6853           | BK4819   |       ST7567       |             PY25Q128HA SPI flash             |      -      |
| FT-2D             | R5F61668RN50BGV | TMS320VC5509AZHH |    ?     |    R5F5630BCDLK    |                     ?                        |      ?      |
| Talkpod A36plus   |       ?         |                  |    ?     |                    |                     ?                        |      ?      |
| Module 17         |       ?         |      ?           |    ?     |         ?          |                     ?                        |      ?      |
| MD-UV3x0 Plus     |       ?         |      ?           |    ?     |         ?          |                     ?                        |      ?      |
| HD2               |       ?         |      ?           |    ?     |         ?          |                     ?                        |      ?      |

### Device documentation

* [Tytera MD-380(G) and MD-390(G)](../../hardware/md380/)
* [Tytera MD-UV380(G), MD-UV390, and Retevis RT3S](../../hardware/mduv380/)
* [Tytera MD-9600 (G)](../../hardware/md9600/)
* [Radioddity GD-77 and Baofeng DM-1801](../../hardware/gd77/)
* [Yaesu FT2D](../../hardware/ft2d/)
* [Ailunce HD1](../../hardware/hd1/)
* [Anytone AT-D878UV](../../hardware/uv878/)
* [LILYGO T-TWR Plus](../../hardware/ttwrplus/)
* [Radtel RT-4D](../../hardware/rt4d/)
* [Connect Systems CS7000-M17 and CS7000-M17 Plus](../../hardware/cs7000/)
* [Retevis C62](../../hardware/c62/)

### Devices without explicit doc pages
* Anytone AT-D890UV
* Module 17
* Talkpod A36plus
* Baofeng DM-1701
* Tytera MD-UV3x0 Plus
* Ailunce HD2

