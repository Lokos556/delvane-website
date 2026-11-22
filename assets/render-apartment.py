"""Render Delvane's architectural cutaway as a standalone vector plate."""
from pathlib import Path
from math import cos, sin, tau
from random import Random

rng = Random(14)
parts = []

def project(x, y, z):
    return (350 + 33*x - 31*y, 172 + 13*x + 15*y - 34*z)

def face(points, fill, stroke="#554e42", width=.45, extra=""):
    pts = " ".join("%.2f,%.2f" % project(*p) for p in points)
    parts.append(f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="{width}" stroke-linejoin="round" {extra}/>')

def box(x,y,z,w,d,h,colors):
    top, front, side = colors
    a,b,c = x+w,y+d,z+h
    face([(x,b,z),(a,b,z),(a,b,c),(x,b,c)],front)
    face([(a,y,z),(a,b,z),(a,b,c),(a,y,c)],side)
    face([(x,y,c),(a,y,c),(a,b,c),(x,b,c)],top)

def line(a,b,color,width=1):
    x,y=project(*a)
    u,v=project(*b)
    parts.append(f'<path d="M{x:.2f} {y:.2f}L{u:.2f} {v:.2f}" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round"/>')

stone=("#e6dece","#b9ac99","#918674")
wood=("#bd926a","#936e50","#775741")
black=("#434542","#313431","#252825")
linen=("#f1eee3","#ccc9bb","#b4b2a4")
brass=("#e4c75c","#ae9251","#8c7239")
def plant(x,y,z,s):
    box(x-.24*s,y-.24*s,z,.48*s,.48*s,.52*s,stone)
    for i in range(36):
        a=i*2.4
        h=rng.uniform(.7,1.65)*s
        r=rng.uniform(.18,.78)*s
        dx,dy=r*cos(a),r*sin(a)
        base=(x,y,z+.48*s)
        tip=(x+dx,y+dy,z+h)
        line(base,tip,"#696c50",.65)
        face([base,(x+dx*.68-.11*s*sin(a),y+dy*.68+.11*s*cos(a),z+h*.87),tip,(x+dx*.68+.11*s*sin(a),y+dy*.68-.11*s*cos(a),z+h*.73)],rng.choice(["#777c60","#899078","#585e48","#a8aa8e"]),"none")

box(-.24,-.24,-.58,10.48,8.48,.28,black)
box(-.18,-.18,-.3,10.36,8.36,.16,brass)
box(-.12,-.12,-.14,10.24,8.24,.24,stone)
for j in range(24):
    y=j/3
    x=0
    while x<9.99:
        w=min(10-x, rng.uniform(1.2,2.6))
        face([(x,y,.105),(x+w,y,.105),(x+w,y+.332,.105),(x,y+.332,.105)],rng.choice(["#c9aa86","#c0a07d","#d1b493","#ceb18e"]),"#947958",.38)
        x+=w
# Low afternoon light through the glazed elevation and contact shadows.
for j in range(6):
    y = .65 + j*.55
    face([(.23,y,.12),(.23,y+.46,.12),(3.64,y+1.42,.12),(3.64,y+.96,.12)], "#fff1cd","none",0,'opacity=".37"')
for x,y,w,d in [(.58,4.8,3.5,2.9),(5.75,1.88,2.2,2.06),(8.14,4.3,1.66,3.49),(6.21,5.25,1.66,1.6)]:
    face([(x,y,.13),(x+w,y,.13),(x+w,y+d,.13),(x,y+d,.13)],"#574531","none",0,'opacity=".26" filter="url(#soft)"')
# Rear elevation, clerestory and built-in cabinetry
box(0,0,.1,10,.22,2.85,stone)
box(0,.22,.1,.22,7.78,2.85,stone)
for i in range(7):
    box(.24,.42+i*.56,.88,.045,.52,1.7,("#b8b4a1","#989c8f","#ced0bd"))
    line((.3,.42+i*.56,2.58),(.3,.42+i*.56,.88),"#5b5e54",1.45)
box(.21,.38,.77,.18,4.04,.12,wood)
# Framed print on the plaster wall.
box(2.67,.23,1.12,1.49,.065,1.19,wood)
face([(2.76,.3,1.2),(4.07,.3,1.2),(4.07,.3,2.23),(2.76,.3,2.23)],"#e4dcca","none")
face([(2.81,.305,1.23),(3.48,.305,2.08),(3.88,.305,1.23)],"#a2916d","none")
for i in range(5):
    box(5.63+i*.81,.25,.1,.78,.85,.93,wood)
box(5.58,.2,1.03,4.37,1,.12,linen)
box(6.5,.42,1.15,.75,.49,.025,black)
box(8.55,.44,1.16,.75,.56,.022,black)
# Backsplash and the warm task light under the wall units.
for i in range(15):
    box(5.66+i*.27,.245,1.15,.257,.015,.79,("#dfd6be","#d7c8aa","#d4c4a5"))
line((5.68,.32,1.95),(9.75,.32,1.95),"#faf0bb",1.6)
for i in range(4):
    box(5.68+i*1.03,.23,1.98,.98,.44,.72,stone)
# Slatted headboard, mattress, folded wool cover, paired pillows
box(.45,4.66,.12,3.57,.19,1.42,wood)
for i in range(32):
    box(.48+i*.11,4.85,.19,.045,.035,1.31,wood)
box(.66,4.9,.13,3.17,2.68,.36,wood)
box(.67,4.91,.49,3.14,2.64,.31,linen)
for i in range(2):
    box(.83+i*1.49,5.02,.8,1.25,.58,.16,linen)
box(.66,6.16,.8,3.16,1.41,.1,("#b6b2a1","#969585","#808172"))
for i in range(20):
    line((.72+i*.155,6.19,.906),(.72+i*.155,7.52,.906),"#c8c4b5",.62)
# Dining table and a pair of chairs
for x,y in [(5.5,2.6),(7.35,2.6),(6.45,1.63)]:
    box(x,y,.13,.58,.55,.45,wood)
    box(x,y+.5,.58,.58,.08,.54,black)
for x in (6.18,6.91):
    box(x,2.22,.12,.13,1.02,.83,black)
box(5.94,1.96,.95,1.48,1.59,.13,wood)
plant(6.71,2.78,1.1,.47)
# Lounge rug, low modular sofa and stone table
box(5.32,4.44,.11,4.06,3.04,.035,("#c5bbab","#b3ab9d","#ada698"))
for i in range(43):
    line((5.36+i*.093,4.5,.148),(5.36+i*.093,7.42,.148),"#d0c8b9",.6)
for y in (4.63,5.65,6.67):
    box(8.33,y,.16,1.14,.97,.38,linen)
    box(8.37,y+.03,.54,.78,.89,.18,linen)
    box(9.17,y,.49,.29,.97,.63,linen)
box(8.31,4.46,.35,1.15,.18,.57,linen)
box(8.31,7.58,.35,1.15,.18,.57,linen)
box(6.66,5.61,.15,.71,.79,.43,black)
box(6.4,5.35,.58,1.23,1.32,.14,stone)
box(6.65,5.64,.72,.5,.36,.08,wood)
plant(9.39,3.1,.14,.83)
box(4.37,4.23,.11,.16,3.76,.47,stone)
for i in range(12):
    box(4.38,4.26+i*.21,.59,.13,.074,1.79,wood)
out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="65 46 647 450"><defs><filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter><filter id="s" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="10"/></filter></defs><ellipse cx="402" cy="388" rx="207" ry="47" fill="#000" opacity=".48" filter="url(#s)"/>'+''.join(parts)+'</svg>'
Path(__file__).with_name("apartment.svg").write_text(out,encoding="utf-8")

