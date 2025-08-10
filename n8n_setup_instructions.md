# تعليمات إعداد N8N للحصول على أفضل النتائج

## 1. إعداد الـ LLM Node في N8N

### Replace the current LLM prompt with:
استبدل الـ prompt الحالي في N8N بهذا النص:

```
Create a responsive interactive HTML content for embedding in an iframe that includes:

SCENE REQUIREMENTS:
- A 3D scene based on: "{{ $json.body.prompt }}"
- Use Three.js (CDN: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js)
- Physics simulation with Cannon.js (CDN: https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js)
- Mouse interaction for dragging objects
- OrbitControls (CDN: https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js)

EDUCATIONAL CONTENT REQUIREMENTS:
- Include an expandable info panel (top-right) with key information about the concept
- Add scientific background, important facts, and educational hints
- Provide simple, clear explanations suitable for learning
- Include interactive tips and usage instructions
- Show relevant formulas, laws, or principles when applicable
- Add "Did you know?" facts related to the topic

STYLING REQUIREMENTS:
- Modern gradient backgrounds using: #0f172a → #1e293b → #334155 (slate gradients)
- Accent colors: #3b82f6 (blue), #10b981 (emerald), #f59e0b (amber), #ef4444 (red)
- Professional floating panels with enhanced glassmorphism effects
- Smooth animations and micro-interactions
- Responsive design optimized for iframe display
- Beautiful loading screen with animated elements
- Control buttons with hover effects positioned as floating UI elements

INTERACTION REQUIREMENTS:
- Mouse drag to move objects in 3D space with visual feedback
- Camera controls with orbit/zoom/pan with smooth damping
- Interactive buttons for adding objects, resetting scene, toggling gravity
- Real-time physics simulation with particle effects
- Object counter, physics stats, and performance indicators
- Expandable info panel with educational content
- Interactive tooltips and help system

TECHNICAL REQUIREMENTS:
- Complete standalone HTML (no external files except CDN)
- Optimized for iframe embedding with enhanced performance
- Mobile-friendly responsive design with touch controls
- Comprehensive error handling for CDN loading failures
- Clean, well-commented code structure with educational annotations
- Advanced lighting setup (ambient + directional + hemisphere + point lights)
- Realistic ground plane with physics collision and shadows
- Premium materials with PBR lighting and reflections

UI LAYOUT REQUIREMENTS:
- Info panel (top-right): Educational content, facts, and explanations
- Control panel (top-left): Scene controls and physics toggles
- Status bar (bottom): Physics stats, object count, performance metrics
- Help overlay: Interaction instructions and tips

OUTPUT FORMAT:
Return ONLY the complete HTML code without any markdown code blocks, explanations, or additional text. Start directly with <!DOCTYPE html> and end with </html>.
```

## 2. إعدادات Node إضافية

### Temperature Setting:
- ضع Temperature = 0.7 للحصول على نتائج إبداعية ولكن منطقية

### Max Tokens:
- ضع Max Tokens = 4000+ للسماح بكود HTML كامل

### Model Selection:
- استخدم GPT-4 أو Claude 3.5 للحصول على أفضل النتائج

## 3. Post-Processing Node (اختياري)

يمكنك إضافة Function Node بعد اللLM لتنظيف النتيجة:

```javascript
// إزالة أي markdown formatting إضافي
let htmlContent = items[0].json.choices[0].message.content;

// إزالة ```html و ``` إذا وجدت
htmlContent = htmlContent.replace(/```html\s*/i, '');
htmlContent = htmlContent.replace(/\s*```\s*$/, '');

// إزالة أي نص تفسيري في البداية أو النهاية
const docTypeIndex = htmlContent.indexOf('<!DOCTYPE html');
if (docTypeIndex > 0) {
  htmlContent = htmlContent.substring(docTypeIndex);
}

const htmlEndIndex = htmlContent.lastIndexOf('</html>');
if (htmlEndIndex > 0) {
  htmlContent = htmlContent.substring(0, htmlEndIndex + 7);
}

return [{
  json: {
    text: htmlContent.trim()
  }
}];
```

## 4. نصائح للحصول على أفضل النتائج

### أمثلة Prompts فعالة:
- "Gravity simulation with bouncing balls"
- "Solar system with orbiting planets"
- "Particle system with interactive forces"
- "3D maze with physics collision"
- "Floating cubes with magnetic attraction"

### تجنب هذه المشاكل:
- لا تطلب شرح مع الكود
- لا تطلب ملفات منفصلة
- تأكد من أن اللLM يرجع HTML فقط