# N8N LLM Prompt Improvements

## Current Prompt Issue
الـ prompt الحالي يطلب من LLM إنشاء HTML كامل، لكن النتيجة بتظهر في iframe داخل الموقع، مش صفحة منفصلة.

## Suggested Improved Prompt

```
Create a responsive interactive HTML content for embedding in an iframe that includes:

SCENE REQUIREMENTS:
- A 3D scene based on: "{{ $json.body.prompt }}"
- Use Three.js (CDN: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js)
- Physics simulation with Cannon.js (CDN: https://cdnjs.cloudflare.com/ajax/libs/cannon.js/0.6.2/cannon.min.js)
- Mouse interaction for dragging objects
- OrbitControls (CDN: https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js)

STYLING REQUIREMENTS:
- Dark theme design (dark backgrounds)
- Professional modern UI
- Smooth animations and transitions
- Responsive design for iframe display
- Loading screen while Three.js loads
- Control buttons positioned as floating UI elements

INTERACTION REQUIREMENTS:
- Mouse drag to move objects in 3D space
- Camera controls with orbit/zoom/pan
- Interactive buttons for adding objects, resetting scene
- Real-time physics simulation
- Visual feedback for user interactions

TECHNICAL REQUIREMENTS:
- Complete standalone HTML (no external files except CDN)
- Optimized for iframe embedding
- Mobile-friendly responsive design
- Error handling for CDN loading
- Clean, commented code structure

Return ONLY the complete HTML code without any markdown formatting or explanations.
```

## Key Changes Needed:

### 1. إزالة التفسيرات الإضافية
- الـ prompt الحالي بيطلب تفسير مع الكود
- المطلوب: HTML فقط بدون شرح

### 2. تحسين التوجيهات للـ iframe
- إضافة توجيهات خاصة بالعرض في iframe
- التأكد من responsive design

### 3. تحديد مصادر CDN بوضوح
- تحديد روابط CDN محددة
- ضمان التوافقية

### 4. تحسين تعليمات الـ output
- طلب HTML فقط بدون markdown
- منع إضافة نص تفسيري