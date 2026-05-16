import { Component, OnInit, ViewChild, ElementRef, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NavController, ToastController } from '@ionic/angular';
import SignaturePad from 'signature_pad';
import { GuestService } from '../../core/services/guest.service';

@Component({
  selector: 'app-check-in',
  templateUrl: './check-in.page.html',
  styleUrls: ['./check-in.page.scss'],
  standalone: false
})
export class CheckInPage implements OnInit {
  @ViewChild('signatureCanvas', { static: false }) canvas!: ElementRef<HTMLCanvasElement>;
  checkInForm!: FormGroup;
  signaturePad!: SignaturePad;
  isCanvasEmpty = true;

  constructor(
    private fb: FormBuilder,
    private guestService: GuestService,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.checkInForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      institution: [''],
      purpose: [''],
      whatsapp: [''],
      signature: [null, Validators.required]
    });
  }

  ionViewDidEnter() {
    setTimeout(() => {
      if (!this.signaturePad) {
        this.initSignaturePad();
      } else {
        this.resizeCanvas();
      }
    }, 100);
  }

  private initSignaturePad(): void {
    const canvasEl = this.canvas.nativeElement;
    this.signaturePad = new SignaturePad(canvasEl, {
      backgroundColor: 'rgba(0,0,0,0)',
      penColor: '#5c8660' // Sage green pen color
    });

    this.resizeCanvas();

    this.signaturePad.addEventListener('beginStroke', () => {
      this.isCanvasEmpty = false;
    });

    this.signaturePad.addEventListener('endStroke', () => {
      this.updateSignatureValue();
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.resizeCanvas();
  }

  private resizeCanvas(): void {
    const canvasEl = this.canvas.nativeElement;
    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    
    // Set actual canvas size based on its CSS container
    canvasEl.width = canvasEl.offsetWidth * ratio;
    canvasEl.height = canvasEl.offsetHeight * ratio;
    canvasEl.getContext('2d')?.scale(ratio, ratio);
    
    // Always clear when resizing
    this.signaturePad?.clear();
    this.isCanvasEmpty = true;
    this.updateSignatureValue();
  }

  clearSignature() {
    this.signaturePad.clear();
    this.isCanvasEmpty = true;
    this.updateSignatureValue();
  }

  private updateSignatureValue() {
    const val = this.isCanvasEmpty ? null : this.signaturePad.toDataURL();
    this.checkInForm.patchValue({ signature: val });
    this.checkInForm.get('signature')?.markAsTouched();
  }

  async submit() {
    if (this.checkInForm.invalid) {
      this.checkInForm.markAllAsTouched();
      return;
    }

    const formData = this.checkInForm.value;
    
    this.guestService.addGuest({
      name: formData.name,
      institution: formData.institution || '-',
      purpose: formData.purpose || '-',
      whatsapp: formData.whatsapp || '-',
      signatureImage: formData.signature
    });

    this.checkInForm.reset();
    this.clearSignature();
    
    const toast = await this.toastCtrl.create({
      message: 'Data tamu berhasil disimpan!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    this.navCtrl.navigateForward('/guest-list');
  }
}
