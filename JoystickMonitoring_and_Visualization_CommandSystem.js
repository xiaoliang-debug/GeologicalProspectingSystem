// 1. 初始化地图
var map = L.map('map-container', { zoomControl: false }).setView([37.4, 106.3], 7.5);

// 2. 加载高清卫星影像
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18
}).addTo(map);

// 3. 完整 5 地市数据
const cityData = {
    "银川市": { 
        coords: [38.47, 106.27], 
        rain: "12.2mm", 
        slope: "5°", 
        ndvi: "0.45", 
        lst: "21°C", 
        soil: "冲积土", 
        hist: "2次", 
        sat: 25, 
        risk: 12, 
        mech: "地形平坦，处于沉降稳定期。无明显形变风险。", 
        advice: "维持常规视频巡视，关注黄河水位。" 
    },
    "石嘴山市": { 
        coords: [39.02, 106.39], 
        rain: "8.5mm", 
        slope: "11°", 
        ndvi: "0.31", 
        lst: "24°C", 
        soil: "岩石", 
        hist: "4次", 
        sat: 15, 
        risk: 22, 
        mech: "贺兰山脉稳定岩层，降雨量较小，滑坡概率处于低位。", 
        advice: "监测老旧矿区采空区，防止地表塌陷。" 
    },
    "吴忠市": { 
        coords: [37.98, 106.20], 
        rain: "52.1mm", 
        slope: "18°", 
        ndvi: "0.55", 
        lst: "18°C", 
        soil: "黄土", 
        hist: "5次", 
        sat: 65, 
        risk: 48, 
        mech: "降雨导致表层黄土含水量上升，需警惕局部公路边坡失稳。", 
        advice: "建议对山区公路关键断面实施无人机全景扫描。" 
    },
    "中卫市": { 
        coords: [37.51, 105.18], 
        rain: "28.4mm", 
        slope: "14°", 
        ndvi: "0.28", 
        lst: "26°C", 
        soil: "风沙土", 
        hist: "3次", 
        sat: 30, 
        risk: 18, 
        mech: "沙漠边缘地形，土壤渗透率高，结构性稳定，风险较低。", 
        advice: "注意沙坡头河段水位对基底的侵蚀。" 
    },
    "固原市": { 
        coords: [36.01, 106.25], 
        rain: "148.6mm", 
        slope: "39°", 
        ndvi: "0.68", 
        lst: "14°C", 
        soil: "黄土", 
        hist: "18次", 
        sat: 92, 
        risk: 95, 
        mech: "【高危】山区坡度极大，强降雨叠加湿陷性黄土。InSAR监测显示位移异常，抗剪强度丧失。", 
        advice: "立即启动一级响应，撤离威胁区人员，关闭所有进山通道。" 
    }
};

// 4. 绘制交互标记
Object.keys(cityData).forEach(name => {
    const d = cityData[name];
    const marker = L.circleMarker(d.coords, {
        radius: 14,
        fillColor: d.risk > 70 ? '#ff4d4f' : '#0091ff',
        color: '#fff',
        weight: 2,
        fillOpacity: 0.9
    }).addTo(map);

    marker.bindTooltip(name, { 
        permanent: true, 
        direction: 'right', 
        className: 'city-tooltip', 
        offset: [10, 0] 
    });

    marker.on('click', () => {
        map.flyTo(d.coords, 10, { duration: 1.2 });
        updateUI(name, d);
    });
});

function updateUI(name, d) {
    document.getElementById('city-name').innerText = name;
    document.getElementById('d-rain').innerText = d.rain;
    document.getElementById('d-slope').innerText = d.slope;
    document.getElementById('d-ndvi').innerText = d.ndvi;
    document.getElementById('d-lst').innerText = d.lst;
    document.getElementById('d-soil').innerText = d.soil;
    document.getElementById('d-hist').innerText = d.hist;
    document.getElementById('bar-soil').style.width = d.sat + "%";

    const rNum = document.getElementById('risk-num');
    const rBar = document.getElementById('risk-bar');
    rNum.innerText = d.risk + "%";
    
    let riskColor = d.risk > 70 ? 'var(--danger)' : (d.risk > 40 ? 'var(--warning)' : 'var(--success)');
    rNum.style.color = riskColor;
    rBar.style.width = d.risk + "%";
    rBar.style.backgroundColor = riskColor;

    document.getElementById('ai-mech').innerText = d.mech;
    document.getElementById('ai-advice').innerText = d.advice;
}