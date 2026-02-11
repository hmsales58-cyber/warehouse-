import streamlit as st
import re

# وظيفة تحويل لينكات جوجل درايف
def fix_drive_link(url):
    if 'drive.google.com' in url:
        file_id = url.split('/')[-2] if '/view' in url else url.split('id=')[-1]
        return f'https://drive.google.com/uc?export=view&id={file_id}'
    return url

st.set_page_config(page_title="Secured Logistics", layout="wide")

# التصميم الفخم (أسود وأزرق) مع مسافات 150 بكسل
st.markdown("""
    <style>
    .stApp { background-color: #000000; color: white; }
    .card {
        border: 2px solid #00adef;
        padding: 40px;
        margin-bottom: 150px; /* المسافة اللي طلبتها */
        border-radius: 15px;
        text-align: center;
        background: rgba(0, 173, 239, 0.05);
    }
    .role { color: #00adef; font-weight: bold; font-size: 1.2rem; }
    .name { font-size: 1.8rem; margin-top: 10px; }
    </style>
""", unsafe_allow_html=True)

st.title("🚛 الهيكل التنظيمي - Secured Logistics")

# عرض الأسماء
names = ["Islam Morad", "Mostafa Sherif", "Ahmed Issa", "Hegazy", "Hamed Elalfy", "Magdi", "Goda"]
roles = ["Manager", "Tech Support", "Tech Support", "Supervisor", "Manager", "Supervisor", "Crew Lead"]

for i, name in enumerate(names):
    st.markdown(f'<div class="card">', unsafe_allow_html=True)
    st.markdown(f'<div class="role">{roles[i]}</div>', unsafe_allow_html=True)
    
    # خانة اللينك
    link = st.text_input(f"انسخ لينك الصورة لـ {name} هنا:", key=f"input_{i}")
    if link:
        st.image(fix_drive_link(link), width=250)
        
    st.markdown(f'<div class="name">{name}</div>', unsafe_allow_html=True)
    st.markdown('</div>', unsafe_allow_html=True)
