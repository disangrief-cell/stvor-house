"""Generate the PNG application icons using only the Python standard library."""
import struct
import zlib

POLYGONS = [
    [(10, 27), (21, 21), (21, 48), (10, 53)],
    [(26, 18), (37, 12), (37, 41), (26, 47)],
    [(42, 10), (54, 7), (54, 36), (42, 41)],
]


def inside(x, y, polygon):
    result = False
    j = len(polygon) - 1
    for i, (xi, yi) in enumerate(polygon):
        xj, yj = polygon[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            result = not result
        j = i
    return result


def chunk(kind, data):
    return struct.pack('!I', len(data)) + kind + data + struct.pack('!I', zlib.crc32(kind + data) & 0xffffffff)


for size in (192, 512):
    rows = bytearray()
    for y in range(size):
        rows.append(0)
        for x in range(size):
            color = (37, 91, 72) if any(inside((x + .5) * 64 / size, (y + .5) * 64 / size, p) for p in POLYGONS) else (245, 244, 239)
            rows.extend(color)
    header = struct.pack('!2I5B', size, size, 8, 2, 0, 0, 0)
    with open(f'icon-{size}.png', 'wb') as output:
        output.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', header) + chunk(b'IDAT', zlib.compress(rows, 9)) + chunk(b'IEND', b''))
