import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PanelState } from './panel-state.enum';

interface StyleData {
  isButtonActive: boolean;
  buttonText: string;
  buttonScale: number;
  buttonLocation: string;
  mascot: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  // Main Panel
  panelColor: string = '#ffffff';
  // Title
  panelQuestion: string = 'Do you love me?';
  imageDescription: string = 'Vector gradient background';

  PanelState = PanelState;
  // Styles Bank
  styles: Record<PanelState, StyleData> = {
    [PanelState.InitialScreen]:
    {//InitialScreen
      isButtonActive: true, buttonText: 'No', buttonScale: 100, buttonLocation: 'original', mascot: 'https://i.pinimg.com/736x/2d/9a/e9/2d9ae98532e2d44da662cf1ad84f97f8.jpg'
    },
    [PanelState.InitialNo]:
    {
      isButtonActive: true, buttonText: 'Are you sure?', buttonScale: 80, buttonLocation: 'original', mascot: 'https://i.pinimg.com/736x/55/e5/ed/55e5edbb1a5b5f6e4f3cefc98de629ca.jpg'
    },
    [PanelState.NextNo1]:
    {
      isButtonActive: true, buttonText: 'For real??', buttonScale: 60, buttonLocation: 'original', mascot: 'https://i.pinimg.com/736x/44/9d/2e/449d2eb7c09692249eae3d5df88319ae.jpg'
    },
    [PanelState.NextNo2]:
    {
      isButtonActive: true, buttonText: 'No doubts?', buttonScale: 40, buttonLocation: 'original', mascot: 'https://i.pinimg.com/736x/c4/3d/ab/c43dabde9b4e965093105578268e1418.jpg'
    },
    [PanelState.NextNo3]:
    {
      isButtonActive: true, buttonText: 'No?', buttonScale: 100, buttonLocation: 'up', mascot: 'https://i.pinimg.com/736x/2d/9a/e9/2d9ae98532e2d44da662cf1ad84f97f8.jpg'
    },
    [PanelState.NextNo4]:
    {
      isButtonActive: false, buttonText: 'How dare you, human!', buttonScale: 100, buttonLocation: 'up', mascot: 'https://i.pinimg.com/webp/736x/4a/f1/13/4af113e01efadbd8a27c68c3b17a3b4a.webp'
    },
    [PanelState.Acceptance]:
    {
      isButtonActive: false, buttonText: 'I knew it! You made a right choice ^^', buttonScale: 100, buttonLocation: 'original', mascot: 'https://i.pinimg.com/webp/736x/86/2d/a9/862da989a4b05c80134eee6af7f511bb.webp'
    } 
  };

  get currentStyle(): StyleData {
    return this.styles[this.currentState];
  }

  // States
  currentState: PanelState = PanelState.InitialScreen;

  onButtonClick(newState: PanelState) {
    this.currentState = newState;
  }
}
