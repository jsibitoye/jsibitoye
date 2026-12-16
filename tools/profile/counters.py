"""Refresh the outlined counts without depending on installed fonts or web fonts."""

import re
from xml.etree import ElementTree as ET

_SVG = "{http://www.w3.org/2000/svg}"
# Left edge, baseline, font size, tracking and room before the arrow.
_LAYOUT = {
    ("260", "76"): (62, 37, 30, -1.15, 162),
    ("124", "84"): (10, 40, 34, -1.50, 85),
}


def _artwork(digits: str, layout: tuple) -> str:
    x, baseline, size, gap, available = layout
    shapes = [_PLUS if d == "+" else _DIGITS[int(d)] for d in digits]
    scale = size / 2048
    width = sum(advance for advance, _ in shapes) * scale + gap * (len(shapes) - 1)
    # Keep long counts centered vertically in the same space above the caption.
    fit = min(1, available / width)
    baseline -= (1 - fit) * size * 0.36
    scale *= fit

    def position(match: re.Match) -> str:
        command, args = match.groups()
        # V takes only y, H only x. All other commands take pairs of coordinates.
        coords = []
        for i, raw in enumerate(args.split()):
            step = float(raw) * scale
            point = baseline - step if command == "V" or i % 2 else x + step
            coords.append(f"{point:.1f}".removesuffix(".0"))
        return command + " ".join(coords)

    result = []
    for advance, outline in shapes:
        result.append(re.sub(r"([MVHLQ])([-0-9. ]+)", position, outline))
        x += advance * scale + gap * fit
    return "".join(result)


def render(svg: str, value: int) -> str:
    """Replace a PR count or citation lower bound, refusing to edit a changed template."""
    if type(value) is not int or not 0 <= value <= 9_999_999:
        raise ValueError("Expected a nonnegative count of at most seven digits")
    try:
        root = ET.fromstring(svg)
    except ET.ParseError as exc:
        raise ValueError("Invalid counter SVG") from exc

    size = root.get("width"), root.get("height")
    if (root.tag != _SVG + "svg" or root.get("role") != "img" or size not in _LAYOUT
            or root.get("viewBox") != f"0 0 {size[0]} {size[1]}"):
        raise ValueError("Unexpected counter dimensions or root")
    label = root.get("aria-label", "")
    match = re.fullmatch(r"(0|[1-9][0-9]{0,6})( PRs (?:merged|reviewed)|\+ Citations)", label)
    titles = root.findall(_SVG + "title")
    if not match or len(titles) != 1 or titles[0].text != label or svg.count(label) != 2:
        raise ValueError("Unknown or inconsistent counter labels")

    old, suffix = match.groups()
    symbol = "+" if suffix.startswith("+") else ""
    path = _artwork(old + symbol, _LAYOUT[size])
    numbers = root.findall(f"{_SVG}path[@fill='#0b223a']")
    if (len(numbers) != 1 or numbers[0].attrib != {"fill": "#0b223a", "d": path}
            or svg.count(path) != 1):
        raise ValueError("Counter artwork does not match its label")

    # Avoid rewriting unrelated paths, XML formatting or other attributes.
    updated = _artwork(str(value) + symbol, _LAYOUT[size])
    return svg.replace(path, updated).replace(label, f"{value}{suffix}")


# Original chart numerals outlined with fontTools SVGPathPen, in digit order.
# Each pair contains an advance and an absolute path in 2048 units per em.
# Inter Bold, copyright 2016 The Inter Project Authors (https://github.com/rsms/inter).
# The outlines are covered by the SIL Open Font License reproduced below.
_PLUS = (1390, "M568 82V1108H822V82ZM183 475V715H1208V475Z")
_DIGITS = (
    (1381, "M690 -20Q502 -20 369 70.5Q236 161 165 331.5Q94 502 94 744Q94 985 165 1156.5"
           "Q236 1328 369 1419Q502 1510 690 1510Q878 1510 1011.5 1418.5Q1145 1327 1216 1156"
           "Q1287 985 1287 744Q1287 502 1216.5 331.5Q1146 161 1012.5 70.5Q879 -20 690 -20Z"
           "M690 233Q782 233 845.5 293Q909 353 942.5 467Q976 581 976 744Q976 908 942.5 1023"
           "Q909 1138 845.5 1198Q782 1258 690 1258Q599 1258 535 1197.5Q471 1137 438 1022.5"
           "Q405 908 405 744Q405 581 438 467Q471 353 535 293Q599 233 690 233Z"),
    (883, "M749 1490V0H444V1221H434L93 979V1259L422 1490Z"),
    (1290, "M124 0V220L652 715Q720 781 766.5 834.5Q813 888 837.5 939.5Q862 991 862 1051"
           "Q862 1118 832 1166Q802 1214 750 1240Q698 1266 631 1266Q562 1266 510 1238"
           "Q458 1210 430 1158Q402 1106 402 1033H110Q110 1178 176.5 1285.5"
           "Q243 1393 361 1451.5Q479 1510 633 1510Q791 1510 909 1453.5Q1027 1397 1092.5 1298"
           "Q1158 1199 1158 1070Q1158 987 1125.5 906Q1093 825 1009.5 724.5Q926 624 773 484"
           "L548 262V251H1178V0Z"),
    (1322, "M659 -20Q497 -20 371.5 35.5Q246 91 173.5 190Q101 289 99 418H406"
           "Q409 362 442.5 320.5Q476 279 533 256Q590 233 660 233Q734 233 790 258.5"
           "Q846 284 878 330Q910 376 910 437Q910 499 876.5 546Q843 593 781 619.5"
           "Q719 646 632 646H494V873H632Q705 873 760 898.5Q815 924 846.5 968.5"
           "Q878 1013 878 1073Q878 1131 851 1174Q824 1217 775.5 1241.5Q727 1266 662 1266"
           "Q597 1266 543 1242.5Q489 1219 456 1177Q423 1135 422 1077H128Q130 1204 200.5 1302"
           "Q271 1400 392 1455Q513 1510 664 1510Q817 1510 932 1454Q1047 1398 1110.5 1303"
           "Q1174 1208 1174 1092Q1174 967 1096.5 883Q1019 799 895 775V764Q1003 750 1077.5 703"
           "Q1152 656 1190 583Q1228 510 1228 417Q1228 291 1155 192Q1082 93 953.5 36.5"
           "Q825 -20 659 -20Z"),
    (1385, "M101 265V506L724 1490H931V1154H808L409 523V511H1293V265ZM814 0V338L820 446V1490"
           "H1107V0Z"),
    (1274, "M628 -20Q475 -20 355.5 36.5Q236 93 166.5 192Q97 291 93 418H391"
           "Q394 360 426.5 315.5Q459 271 512 246.5Q565 222 628 222Q703 222 760.5 255.5"
           "Q818 289 851 349Q884 409 884 488Q884 567 850.5 628.5Q817 690 758.5 724"
           "Q700 758 623 758Q556 758 494.5 731.5Q433 705 399 660L125 708L196 1490H1098V1238"
           "H449L411 861H419Q459 915 537.5 950Q616 985 712 985Q813 985 898.5 949"
           "Q984 913 1047 847.5Q1110 782 1145 692Q1180 602 1180 495Q1180 345 1110.5 229"
           "Q1041 113 916.5 46.5Q792 -20 628 -20Z"),
    (1330, "M684 -20Q571 -20 465 18Q359 56 275.5 140.5Q192 225 143 365Q94 505 94 710"
           "Q94 898 136 1046Q178 1194 257 1298Q336 1402 447 1456Q558 1510 695 1510"
           "Q842 1510 955 1452.5Q1068 1395 1137.5 1297.5Q1207 1200 1221 1077H921"
           "Q902 1156 842.5 1201.5Q783 1247 695 1247Q597 1247 529.5 1189Q462 1131 428 1024.5"
           "Q394 918 394 771H404Q438 836 494.5 883Q551 930 624 954.5Q697 979 778 979"
           "Q910 979 1013.5 917.5Q1117 856 1177 747Q1237 638 1237 498Q1237 347 1167 230"
           "Q1097 113 973 46.5Q849 -20 684 -20ZM682 222Q756 222 814 257.5Q872 293 906 353.5"
           "Q940 414 940 490Q940 565 907 625Q874 685 816 720.5Q758 756 684 756"
           "Q629 756 582 735Q535 714 499.5 677Q464 640 444.5 592Q425 544 425 489"
           "Q425 416 458 355.5Q491 295 549.5 258.5Q608 222 682 222Z"),
    (1191, "M177 0 797 1228V1238H75V1490H1116V1234L494 0Z"),
    (1333, "M666 -20Q499 -20 370 35Q241 90 167.5 185Q94 280 94 400Q94 493 136.5 571.5"
           "Q179 650 251.5 702.5Q324 755 415 770V779Q296 804 222 896Q148 988 148 1110"
           "Q148 1225 215 1315.5Q282 1406 399 1458Q516 1510 666 1510Q815 1510 932.5 1458"
           "Q1050 1406 1117.5 1315.5Q1185 1225 1185 1110Q1185 988 1110 896Q1035 804 919 779"
           "V770Q1008 755 1080.5 702.5Q1153 650 1196.5 571.5Q1240 493 1240 400"
           "Q1240 280 1166 185Q1092 90 962.5 35Q833 -20 666 -20ZM666 206Q743 206 800 233.5"
           "Q857 261 889 310.5Q921 360 921 424Q921 490 888 540.5Q855 591 797.5 620.5"
           "Q740 650 666 650Q592 650 534.5 621Q477 592 444 541.5Q411 491 411 424"
           "Q411 360 442.5 311Q474 262 532 234Q590 206 666 206ZM666 874Q730 874 779.5 900"
           "Q829 926 857.5 972Q886 1018 886 1077Q886 1137 858 1182Q830 1227 780.5 1252"
           "Q731 1277 666 1277Q601 1277 551.5 1252Q502 1227 474 1182Q446 1137 446 1077"
           "Q446 1018 474 972Q502 926 552 900Q602 874 666 874Z"),
    (1330, "M636 -22Q489 -22 375.5 36Q262 94 193 193Q124 292 109 415H411Q429 335 488 288"
           "Q547 241 636 241Q734 241 801.5 299.5Q869 358 903.5 465.5Q938 573 938 720H928"
           "Q894 656 837.5 609Q781 562 708.5 536.5Q636 511 554 511Q422 511 317.5 573"
           "Q213 635 153.5 744Q94 853 94 993Q94 1144 164 1261.5Q234 1379 359 1446.5"
           "Q484 1514 649 1512Q762 1512 867 1473.5Q972 1435 1055.5 1350.5Q1139 1266 1188 1126"
           "Q1237 986 1237 781Q1237 592 1194.5 443.5Q1152 295 1073.5 191Q995 87 884 32.5"
           "Q773 -22 636 -22ZM647 735Q702 735 749.5 756.5Q797 778 832 814.5Q867 851 887 899"
           "Q907 947 907 1003Q907 1075 873.5 1135Q840 1195 782 1231.5Q724 1268 649 1268"
           "Q576 1268 517.5 1232.5Q459 1197 425 1136.5Q391 1076 391 1001Q391 926 424.5 866"
           "Q458 806 515.5 770.5Q573 735 647 735Z"),
)

# Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)
#
# This Font Software is licensed under the SIL Open Font License, Version 1.1.
# This license is copied below, and is also available with a FAQ at:
# https://scripts.sil.org/OFL
#
#
# -----------------------------------------------------------
# SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
# -----------------------------------------------------------
#
# PREAMBLE
# The goals of the Open Font License (OFL) are to stimulate worldwide
# development of collaborative font projects, to support the font creation
# efforts of academic and linguistic communities, and to provide a free and
# open framework in which fonts may be shared and improved in partnership
# with others.
#
# The OFL allows the licensed fonts to be used, studied, modified and
# redistributed freely as long as they are not sold by themselves. The
# fonts, including any derivative works, can be bundled, embedded,
# redistributed and/or sold with any software provided that any reserved
# names are not used by derivative works. The fonts and derivatives,
# however, cannot be released under any other type of license. The
# requirement for fonts to remain under this license does not apply
# to any document created using the fonts or their derivatives.
#
# DEFINITIONS
# "Font Software" refers to the set of files released by the Copyright
# Holder(s) under this license and clearly marked as such. This may
# include source files, build scripts and documentation.
#
# "Reserved Font Name" refers to any names specified as such after the
# copyright statement(s).
#
# "Original Version" refers to the collection of Font Software components as
# distributed by the Copyright Holder(s).
#
# "Modified Version" refers to any derivative made by adding to, deleting,
# or substituting -- in part or in whole -- any of the components of the
# Original Version, by changing formats or by porting the Font Software to a
# new environment.
#
# "Author" refers to any designer, engineer, programmer, technical
# writer or other person who contributed to the Font Software.
#
# PERMISSION & CONDITIONS
# Permission is hereby granted, free of charge, to any person obtaining
# a copy of the Font Software, to use, study, copy, merge, embed, modify,
# redistribute, and sell modified and unmodified copies of the Font
# Software, subject to the following conditions:
#
# 1) Neither the Font Software nor any of its individual components,
# in Original or Modified Versions, may be sold by itself.
#
# 2) Original or Modified Versions of the Font Software may be bundled,
# redistributed and/or sold with any software, provided that each copy
# contains the above copyright notice and this license. These can be
# included either as stand-alone text files, human-readable headers or
# in the appropriate machine-readable metadata fields within text or
# binary files as long as those fields can be easily viewed by the user.
#
# 3) No Modified Version of the Font Software may use the Reserved Font
# Name(s) unless explicit written permission is granted by the corresponding
# Copyright Holder. This restriction only applies to the primary font name as
# presented to the users.
#
# 4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
# Software shall not be used to promote, endorse or advertise any
# Modified Version, except to acknowledge the contribution(s) of the
# Copyright Holder(s) and the Author(s) or with their explicit written
# permission.
#
# 5) The Font Software, modified or unmodified, in part or in whole,
# must be distributed entirely under this license, and must not be
# distributed under any other license. The requirement for fonts to
# remain under this license does not apply to any document created
# using the Font Software.
#
# TERMINATION
# This license becomes null and void if any of the above conditions are
# not met.
#
# DISCLAIMER
# THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
# EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
# MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
# OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
# COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
# INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
# DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
# FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
# OTHER DEALINGS IN THE FONT SOFTWARE.
