# Airflow Lab 2.0 · 房间气流实验室

**Should a fan blow in or out?** Move it along the floor, change the openings and compare the simulated airflow in a 3D room.

**风扇朝里吹还是朝外吹？** 拖动风扇，改变门窗布局，观察三维气流轨迹和净风量的变化。

## Run locally / 本地运行

Download [index.html](./index.html) using GitHub’s **Download raw file** button and open it in a modern browser. The single file includes the solver, font and original comparison experiments. No installation, network connection or API key is needed.

在 GitHub 中打开 [index.html](./index.html)，点击 **Download raw file** 下载，用浏览器直接打开。页面内含求解器、字体和原版实验数据，可以离线使用。右上角可切换中英文。

To serve the repository locally, run the following command and open [localhost:8000](http://localhost:8000). For static hosting, serve the repository root with no build command.

也可以在仓库根目录启动本地服务，访问 [localhost:8000](http://localhost:8000)。部署到静态托管平台时，直接使用仓库根目录，无需构建。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Try an experiment / 试做一个实验

1. Start with the default 4.8 × 3.2 × 2.8 m room and a fan 0.60 m from the window. Compare **Blow in** and **Blow out** at 1,000 RPM.
2. Change the fan’s X position to 1.80 m. Repeat both directions with the same speed and room settings.
3. Use **Find best position with AI** to compare floor positions at fixed heading, tilt, height, speed and environmental conditions. Review the estimated gain before applying it.
4. Open **Reference** to view the eight original runs or export the current simulation as CSV.

1. 保持默认房间和 1000 RPM 转速，让风扇离窗 0.60 米，比较「向室内吹」与「向窗外吹」的净风量。
2. 将风扇 X 坐标改为 1.80 米，其他参数不变，再比较两个方向。
3. 点击「AI 寻找最佳位置」，固定朝向、仰角、高度、转速和环境，比较不同摆放位置。查看预计变化后可以应用或撤销。
4. 点击「原版对照」查看八组固定条件下的实验数据，或导出当前模拟的 CSV。

| Controls / 操作 | Effect / 效果 |
| --- | --- |
| Drag fan or tag / 拖动风扇或标签 | Move on the floor / 移动风扇 |
| Tap fan / 轻点风扇 | Reverse heading / 水平反向 |
| Drag background, scroll or pinch / 拖动背景、滚轮或双指缩放 | Orbit and zoom / 旋转和缩放视角 |
| Room / 房间 | Length 3–8 m, width 2.5–6 m, height 2.3–4.2 m, bed and openings / 调整长宽高、床铺和门窗 |
| Air / 环境 | Indoor and outdoor temperature, wind speed and heading / 室内外温度、自然风速和风向 |

## Model and limits / 模型与局限

The browser computes a short 3D flow simulation on a staggered grid. The 45 cm fan applies distributed thrust proportional to RPM squared. Wind and temperature differences affect pressure at one window and one door on separate walls. The search uses kernel regression to explore up to 18 positions and rechecks up to four alternatives on the live grid. It runs locally and cannot guarantee a global optimum.

Net airflow is half the absolute difference between the two signed outward fluxes. Nominal air changes per hour equal 60 times net flow in m³/min divided by room volume in m³. These estimates do not measure local mixing or predict cooling time. The live solver uses a coarse grid and has no physical calibration. Compare settings within the same model. The archived viewer uses a different grid and boundary treatment.

浏览器使用三维交错网格进行短时计算，用分布力近似直径 45 厘米的风扇，推力与转速平方成正比。模型包含位于不同墙面的一扇窗和一扇门。自然风和温差影响开口压差。位置搜索在本地用核回归筛选最多 18 个位置，再用实时网格复算最多 4 个备选位置，无法保证找到全局最优解。

净风量取两个开口向外有符号通量之差的绝对值的一半。名义换气次数等于每分钟净风量乘以 60，再除以房间体积。结果无法反映每个角落的换气程度，也无法预测降温时间。实时版使用粗网格，未经实物校准。原版实验的网格和边界处理不同，建议在同一模型内比较。

## Tests / 测试

Run `node --test tests/airflow.test.cjs` with Node.js 18 or newer. The tests load the solver directly from the standalone page. No npm install is needed.

使用 Node.js 18 或更新版本执行上述命令，直接测试网页内嵌的求解器，无需安装依赖。

## Font / 字体

[Space Grotesk](https://github.com/floriankarsten/space-grotesk) © 2020 The Space Grotesk Project Authors. The SIL Open Font License 1.1 is included in the HTML.
