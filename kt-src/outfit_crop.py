"""Flow 3x3 옷 판을 9장으로 자른다(칸 나누기 방식).
- 흰 바탕을 판 가장자리에서 채워 투명하게.
- 1/3·2/3 근처에서 가장 하얀 줄을 찾아 칸을 나누고, 칸마다 큰 덩어리(가장 큰 것의 2% 이상)만 남긴다.
- 높이 260 webp로 저장. 사용: python3 crop.py 판.jpg 접두어"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, prefix = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(int); H, W = a.shape[:2]
mx, mn = a.max(2), a.min(2)
white = (mn > 228) & (mx - mn < 24)
lab, n = nd.label(white)
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(edge)); fg = ~bg
def cut(prof, L):
    out = [0]
    for f in (1/3, 2/3):
        lo, hi = int(L*f - L*.08), int(L*f + L*.08)
        seg = prof[lo:hi]; best = np.flatnonzero(seg == seg.min())
        out.append(lo + int(best[len(best)//2]))
    return out + [L]
ys = cut(fg.sum(1), H); xs = cut(fg.sum(0), W)
alpha = np.where(bg, 0, 255).astype(np.uint8)
near = nd.binary_dilation(bg, iterations=1) & fg; lum = a.mean(2)
alpha[near & (lum > 200)] = np.clip((255 - lum[near & (lum > 200)]) * 4, 0, 255).astype(np.uint8)
rgba = np.dstack([a.astype(np.uint8), alpha])
for r in range(3):
    for c in range(3):
        y0, y1, x0, x1 = ys[r], ys[r+1], xs[c], xs[c+1]
        cf = fg[y0:y1, x0:x1]; l2, m = nd.label(cf)
        if not m: sys.exit(f'empty cell {r},{c}')
        sz = nd.sum(cf, l2, range(1, m+1)); keep = np.isin(l2, [i+1 for i in range(m) if sz[i] >= sz.max()*.02])
        piece = rgba[y0:y1, x0:x1].copy(); piece[..., 3] = np.where(keep, piece[..., 3], 0)
        yy, xx = np.nonzero(piece[..., 3] > 8); piece = piece[yy.min():yy.max()+1, xx.min():xx.max()+1]
        p = Image.fromarray(piece, 'RGBA'); s = 260 / p.height
        p = p.resize((max(1, round(p.width*s)), 260), Image.LANCZOS)
        fn = f'{prefix}_{r*3+c}.webp'; p.save(fn, 'WEBP', quality=86, method=6); print(fn, p.size)
