# NeuroWeave AI Agent Instructions

## Project Overview
NeuroWeave is a visionary research and software project exploring the connection between human consciousness and technology. The core mission is to create a system that interacts with the human brain during sleep — not to control it, but to analyze, influence, and enhance dream experiences through safe, non-invasive sensory stimulation and artificial intelligence.

## Vision & Mission
The project combines neuroscience, AI, and bio-signal processing to:
- Detect sleep phases (especially REM sleep)
- Interpret emotional and cognitive patterns during sleep
- Deliver subtle external cues (sound, vibration, light) to shape dream content
- Enable lucid dreaming, improved sleep quality, and emotional well-being
- Support mental wellness and creative dream generation
- Advance research in sleep and consciousness studies

**Core Principle**: Technology and the human mind coexisting in harmony — where machines don't just assist us while awake, but also dream alongside us. 🌙

## Core Architecture Principles

### Domain-Driven Design
- **Sleep Phase Detection**: REM sleep identification and real-time sleep state monitoring
- **Neural Signal Processing**: EEG sensor data acquisition, filtering, and pattern analysis
- **AI-Based Neural Decoding**: Interpret emotional and cognitive patterns from brain signals
- **Sensory Feedback Systems**: Non-invasive audio, visual, and haptic stimulation
- **Dream Enhancement**: Lucid dreaming facilitation and dream content enrichment
- **Wellness & Research**: Mental health support and consciousness research platform

### Key Components (When Implemented)
- `src/neural/` - EEG sensor integration and neural signal analysis
- `src/sleep/` - REM detection and sleep phase monitoring
- `src/ai/` - Neural decoding models and pattern recognition
- `src/feedback/` - Non-invasive sensory stimulation systems
- `src/dreams/` - Dream enhancement and lucid dreaming features
- `src/wellness/` - Mental health and relaxation support
- `src/research/` - Consciousness studies and experimental frameworks
- `src/safety/` - Ethical safeguards and safety monitoring

## Development Guidelines

### Safety-First Approach
- **Ethical Foundation**: Never attempt to control thoughts or decisions - only enhance natural processes
- **Non-Invasive Only**: All interactions must be through safe, external sensory stimulation
- **User Autonomy**: Maintain complete user control with easy opt-out mechanisms
- **Research Ethics**: Follow strict protocols for human subject research and informed consent
- **Safety Monitoring**: Implement comprehensive health monitoring and emergency protocols

### Real-Time Constraints
- Expect low-latency requirements for neural signal processing (< 100ms)
- Use appropriate data structures for real-time streaming (circular buffers, lock-free queues)
- Consider hardware-specific optimizations for signal processing

### Research Applications
- **Dream Cognition Studies**: Tools for analyzing dream content and emotional states
- **Mental Wellness Support**: Therapeutic applications for relaxation and emotional well-being
- **Creative Enhancement**: Systems for inspiring and facilitating creative dream experiences
- **Sleep Quality Improvement**: Features to optimize sleep patterns and recovery
- **Consciousness Research**: Platform for advancing understanding of sleep and awareness

### Research-Oriented Code
- Maintain detailed logging and data collection for research purposes
- Include metadata and provenance tracking for experimental data
- Design modular, configurable systems for hypothesis testing
- Document experimental parameters and configurations

### Data Privacy & Ethics
- Implement strong data encryption for neural and biometric data
- Follow research ethics protocols and informed consent requirements
- Provide clear data retention and deletion policies
- Consider regulatory compliance (FDA, IRB, GDPR)

## Technology Stack Expectations

### Signal Processing
- Prefer Python with NumPy/SciPy for signal processing algorithms
- Consider real-time frameworks like RTAudio or PortAudio for audio feedback
- Use specialized libraries like MNE-Python for EEG analysis

### Machine Learning
- PyTorch or TensorFlow for neural networks and dream pattern recognition
- Scikit-learn for classical ML approaches
- Consider edge deployment with ONNX or TensorFlow Lite for real-time inference

### Hardware Integration
- Expect integration with EEG headsets, sleep monitoring devices
- Plan for cross-platform compatibility (Windows, Linux, macOS)
- Consider embedded systems for dedicated sleep monitoring hardware

## Development Workflow

### Experimental Development
- Use Jupyter notebooks for research and algorithm prototyping
- Maintain separate branches for different experimental approaches
- Include detailed experiment documentation and results

### Testing Strategy
- Unit tests for signal processing algorithms with synthetic data
- Integration tests with simulated hardware interfaces
- Consider ethics board approval for human subject testing

### Documentation Requirements
- Document all algorithms with mathematical formulations
- Include citations to relevant neuroscience and sleep research
- Maintain clear API documentation for hardware interfaces

## Code Patterns

### Configuration Management
```python
# Use structured configuration for experimental parameters
@dataclass
class ExperimentConfig:
    sampling_rate: int = 256  # Hz
    dream_detection_threshold: float = 0.7
    feedback_intensity: float = 0.5
    safety_timeout: int = 300  # seconds
```

### Error Handling
```python
# Always include safety-critical error handling
try:
    process_neural_signal(data)
except SignalAnomalyError as e:
    emergency_stop()
    log_safety_event(e)
    raise
```

## File Organization
When code is added, organize by functional domains rather than technical layers:
```
src/
├── neural/           # Neural signal processing
├── ai/              # ML models and inference
├── feedback/        # Sensory output systems
├── sleep/           # Sleep state monitoring
├── safety/          # Safety and monitoring
├── config/          # Configuration management
└── experiments/     # Research experiments and analysis
```

## Research Context
This is an experimental research project. Code should be:
- Well-documented for reproducibility
- Modular for easy experimentation
- Safety-conscious for human subjects
- Compliant with research ethics standards

Always consider the experimental nature and potential risks when implementing features related to neural interfaces and sleep manipulation.