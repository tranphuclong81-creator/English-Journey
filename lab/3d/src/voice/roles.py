from kk import style
# vai: âm sắc, ngữ điệu, độ nhấn nhá, tốc độ, hệ số cao độ. Tất cả đọc theo phiên âm Anh-Anh cho khớp thẻ từ.
R={
 'n':({'bf_emma':.8,'af_heart':.2},{'af_heart':.5,'bf_lily':.25,'af_sarah':.25},1.12,.95,1.0),            # người đọc chính: Emma
 'h':({'af_heart':.65,'bf_isabella':.35},{'af_heart':.7,'af_sarah':.3},1.12,.97,1.0),                     # Heart
 'm':({'bm_george':.6,'am_michael':.4},{'am_michael':.45,'bm_george':.3,'bm_fable':.25},1.08,.97,1.0),    # George
 'c':({'bm_fable':.65,'am_fenrir':.35},{'bm_fable':.5,'am_fenrir':.5},1.15,1.0,1.02),                      # bếp trưởng Bảo
 't':({'am_michael':.55,'bm_george':.45},{'am_michael':.7,'am_puck':.3},1.1,.95,1.0),                     # thầy
 's':({'am_santa':.7,'bm_george':.3},{'am_santa':.6,'bm_george':.4},1.15,.93,.96),                        # ông già Noel
 'g':({'bf_lily':.5,'af_sky':.5},{'af_jessica':.6,'bf_lily':.4},1.12,.97,1.13),                           # bạn nữ
 'b':({'am_puck':.45,'af_river':.55},{'am_puck':.35,'af_jessica':.65},1.1,.97,1.10),                      # bạn nam
 'mg':({'af_bella':.5,'af_heart':.5},{'af_bella':.6,'af_jessica':.4},1.1,.97,1.08),                       # em (nữ)
 'mb':({'am_liam':.5,'af_nova':.5},{'am_liam':.35,'af_sarah':.65},1.1,.97,1.08),                          # em (nam)
}
_c={}
def role(r,mood='warm',calm=0):
    t,p,g,sp,k=R[r]; g=g*(1.16 if mood=='joy' else 1.06 if mood=='ask' else 1.0)*(1-.1*calm); q=(r,round(g,3))
    if q not in _c: _c[q]=style(t,p,g)
    return _c[q],sp*(1.03 if mood=='joy' else 1.0),k
