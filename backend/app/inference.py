import torch
from torchvision import transforms
from torchvision.models.detection import fasterrcnn_resnet50_fpn
from PIL import Image
import io

DENTAL_CLASS_NAMES = [
    "__background__",
    "caries", "periapical_lesion", "restoration_failure", "periodontal_bone_loss",
    "implant_failure", "root_canal_problem", "pulpitis", "enamel_defect",
    "calculus", "bone_fracture", "missing_tooth", "supernumerary_tooth",
    "impacted_tooth", "malocclusion", "bruxism_wear", "gingival_recession",
    "peri_implantitis", "hyperocclusion", "artifact"
]

class DentalDetector:
    def __init__(self, model_path=None, device="cpu", score_threshold=0.3):
        self.device = torch.device(device)
        self.score_threshold = score_threshold
        self.model = fasterrcnn_resnet50_fpn(pretrained=False, num_classes=len(DENTAL_CLASS_NAMES))
        if model_path:
            checkpoint = torch.load(model_path, map_location=self.device)
            state = checkpoint.get("model_state_dict", checkpoint)
            self.model.load_state_dict(state)
        else:
            # ImageNet backbone for development
            self.model = fasterrcnn_resnet50_fpn(pretrained=True)
        self.model.to(self.device)
        self.model.eval()
        self.transform = transforms.Compose([transforms.ToTensor()])

    def predict(self, pil_image):
        img = self.transform(pil_image).to(self.device)
        with torch.no_grad():
            outputs = self.model([img])
        out = outputs[0]
        results = []
        scores = out["scores"].cpu().numpy()
        boxes = out["boxes"].cpu().numpy()
        labels = out["labels"].cpu().numpy()
        for score, box, label in zip(scores, boxes, labels):
            if score < self.score_threshold:
                continue
            results.append({
                "label": DENTAL_CLASS_NAMES[int(label)] if int(label) < len(DENTAL_CLASS_NAMES) else str(int(label)),
                "score": float(score),
                "bbox": [float(x) for x in box.tolist()]  # [x1, y1, x2, y2]
            })
        return results
